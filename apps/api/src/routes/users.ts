import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../utils/db';
import { z } from 'zod';

const router = Router();

const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
});

router.get('/users', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

router.post('/users', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = createUserSchema.parse(req.body);
    const user = await prisma.user.create({
      data: body,
    });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

export default router;
