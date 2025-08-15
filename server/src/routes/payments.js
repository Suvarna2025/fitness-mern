import { Router } from 'express';
import Stripe from 'stripe';
import dotenv from 'dotenv';
import Payment from '../models/Payment.js';
import Booking from '../models/Booking.js';

dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-06-20' });
const router = Router();

router.post('/create-intent', async (req,res)=>{
  const { bookingId, amountInINR } = req.body;
  const amount = Math.round(Number(amountInINR || 0) * 100);
  const intent = await stripe.paymentIntents.create({ amount, currency: 'inr', metadata: { bookingId } });
  const payment = await Payment.create({ provider: 'stripe', providerPaymentId: intent.id, amount: amount/100, currency: 'INR', bookingId, status: 'requires_payment' });
  res.json({ clientSecret: intent.client_secret, paymentId: payment._id });
});

router.post('/webhook', async (req,res)=>{
  // In production: use express.raw() and signature verification.
  const event = req.body;
  if (event.type === 'payment_intent.succeeded') {
    const intent = event.data.object;
    await Payment.findOneAndUpdate({ providerPaymentId: intent.id }, { status: 'paid' }).exec();
    await Booking.findByIdAndUpdate(intent.metadata.bookingId, { status: 'confirmed' }).exec();
  }
  res.json({ received: true });
});

export default router;
