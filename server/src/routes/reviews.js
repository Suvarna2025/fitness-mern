import { Router } from 'express';
import Review from '../models/Review.js';
import { isAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req,res)=>{
  const { trainerId } = req.query;
  const q = {};
  if (trainerId) q.trainerId = trainerId;
  const items = await Review.find(q).limit(200).exec();
  res.json(items);
});

router.post('/', isAuth, async (req,res)=>{
  const doc = await Review.create({ ...req.body, userId: req.user.id });
  res.json(doc);
});

export default router;
