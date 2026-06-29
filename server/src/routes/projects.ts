import { Router, Request, Response } from 'express';
import Project from '../models/Project';

const router = Router();

router.get('/', async (_req: Request, res: Response) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    return res.json({ success: true, data: projects });
  } catch (error) {
    console.error('Projects error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch projects.',
    });
  }
});

export default router;
