import { Router } from 'express';
import { AuthController } from '../controller/AuthController';
import { TaskController } from '../controller/TaskController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const auth = new AuthController();
const tasks = new TaskController();

router.post('/auth/register', auth.register);
router.post('/auth/login', auth.login);

router.use('/tasks', authMiddleware);
router.get('/tasks', tasks.list);
router.post('/tasks', tasks.create);
router.put('/tasks/:id', tasks.update);
router.delete('/tasks/:id', tasks.delete);

export default router;
