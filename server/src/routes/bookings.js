import { Router } from 'express';
import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import Schedule from '../models/Schedule.js';
import { isAuth } from '../middleware/auth.js';

const router = Router();

router.get('/me', isAuth, async (req,res)=>{
  const items = await Booking.find({ userId: req.user.id }).exec();
  res.json(items);
});

router.post('/', isAuth, async (req,res,next)=>{
  try {
    const { scheduleId } = req.body;
    const session = await mongoose.startSession();
    let bookingDoc;
    await session.withTransaction(async ()=>{
      const sched = await Schedule.findById(scheduleId).session(session).exec();
      if(!sched || sched.status!=='open' || sched.spotsLeft<=0) throw new Error('Full or unavailable');
      sched.spotsLeft -= 1;
      await sched.save({ session });
      bookingDoc = await Booking.create([{ userId: req.user.id, scheduleId, status: 'reserved' }], { session });
    });
    session.endSession();
    res.json(bookingDoc[0]);
  } catch(e){ next(e); }
});

router.put('/:id/cancel', isAuth, async (req,res)=>{
  const b = await Booking.findByIdAndUpdate(req.params.id, { status: 'cancelled' }, { new: true }).exec();
  res.json(b);
});

export default router;
