import { Response } from 'express';
import { getRepository } from 'typeorm';
import { Task } from '../entity/Task';
import { AuthRequest } from '../middleware/auth';

export class TaskController {
  async list(req: AuthRequest, res: Response): Promise<void> {
    const tasks = await getRepository(Task).find({ where: { user: { id: req.userId } }, order: { createdAt: 'DESC' } });
    res.json(tasks);
  }

  async create(req: AuthRequest, res: Response): Promise<void> {
    const { title, description, priority } = req.body;
    const task = getRepository(Task).create({ title, description, priority, user: { id: req.userId } as any });
    await getRepository(Task).save(task);
    res.status(201).json(task);
  }

  async update(req: AuthRequest, res: Response): Promise<void> {
    const task = await getRepository(Task).findOne({ where: { id: parseInt(req.params.id), user: { id: req.userId } } });
    if (!task) { res.status(404).json({ error: 'Not found' }); return; }
    Object.assign(task, req.body);
    await getRepository(Task).save(task);
    res.json(task);
  }

  async delete(req: AuthRequest, res: Response): Promise<void> {
    const result = await getRepository(Task).delete({ id: parseInt(req.params.id), user: { id: req.userId } as any });
    if (!result.affected) { res.status(404).json({ error: 'Not found' }); return; }
    res.status(204).send();
  }
}
