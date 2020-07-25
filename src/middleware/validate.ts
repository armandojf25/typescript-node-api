import { Request, Response, NextFunction } from 'express';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';

export function validateBody(type: any) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const obj = plainToClass(type, req.body);
    const errors = await validate(obj, { skipMissingProperties: true });
    if (errors.length > 0) {
      const messages = errors.map(e => Object.values(e.constraints || {}).join(', '));
      res.status(422).json({ errors: messages });
      return;
    }
    req.body = obj;
    next();
  };
}
