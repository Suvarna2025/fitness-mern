import { Router } from 'express';
import Class from '../models/Class.js';

const router = Router();

router.get('/', async (req,res)=>{
  const { type, min, max, difficulty } = req.query;
  const q = {};
  if (type) q.type = String(type);
  if (difficulty) q.difficulty = String(difficulty);
  if (min || max) q.durationMin = {};
  if (min) q.durationMin.$gte = Number(min);
  if (max) q.durationMin.$lte = Number(max);
  const items = await Class.find(q).limit(100).exec();
  res.json(items);
});

router.get('/:id', async (req,res)=>{
  const item = await Class.findById(req.params.id).exec();
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

router.post('/', async (req,res)=>{
  const doc = await Class.create(req.body);
  res.json(doc);
});

export default router;
