import { Router } from 'express';
import Class from '../models/Class.js';
import { isAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', isAuth, async (req,res)=>{
  // Very basic content-based recommendation demo:
  // Reads user preferences from token payload (in real app, load user doc)
  const userPrefs = { classTypes: ['yoga','strength'], durations: [30,45,60] };
  const classes = await Class.find({
    type: { $in: userPrefs.classTypes },
    durationMin: { $in: userPrefs.durations }
  }).limit(10).exec();
  res.json(classes);
});

export default router;
