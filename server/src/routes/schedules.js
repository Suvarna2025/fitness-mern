import { Router } from 'express';
import Schedule from '../models/Schedule.js';

const router = Router();

router.get('/', async (req,res)=>{
  const { classId, trainerId, from, to } = req.query;
  const q = {};
  if (classId) q.classId = classId;
  if (trainerId) q.trainerId = trainerId;
  if (from || to) q.startTime = {};
  if (from) q.startTime.$gte = new Date(String(from));
  if (to) q.startTime.$lte = new Date(String(to));
  const items = await Schedule.find(q).limit(200).exec();
  res.json(items);
});

router.post('/', async (req,res)=>{
  const doc = await Schedule.create(req.body);
  res.json(doc);
});

export default router;
