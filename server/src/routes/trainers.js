import { Router } from 'express';
import Trainer from '../models/Trainer.js';
import { isAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req,res)=>{
  const { specialty, q } = req.query;
  const query = {};
  if (specialty) query.specialties = { $in: [String(specialty)] };
  if (q) query.$text = { $search: String(q) };
  const trainers = await Trainer.find(query).limit(50).exec();
  res.json(trainers);
});

router.get('/:id', async (req,res)=>{
  const t = await Trainer.findById(req.params.id).exec();
  if (!t) return res.status(404).json({ message: 'Not found' });
  res.json(t);
});

router.post('/', isAuth, async (req,res)=>{
  const doc = await Trainer.create(req.body);
  res.json(doc);
});

router.put('/:id', isAuth, async (req,res)=>{
  const doc = await Trainer.findByIdAndUpdate(req.params.id, req.body, { new: true }).exec();
  res.json(doc);
});

export default router;
