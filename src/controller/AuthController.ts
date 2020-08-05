import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../entity/User';

export class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    const { username, email, password } = req.body;
    const repo = getRepository(User);

    const exists = await repo.findOne({ where: [{ email }, { username }] });
    if (exists) { res.status(409).json({ error: 'User already exists' }); return; }

    const user = repo.create({ username, email, password: await bcrypt.hash(password, 10) });
    await repo.save(user);

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.status(201).json({ user: { id: user.id, username: user.username, email: user.email }, token });
  }

  async login(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body;
    const user = await getRepository(User).findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      res.status(401).json({ error: 'Invalid credentials' }); return;
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ user: { id: user.id, username: user.username, email: user.email }, token });
  }
}
