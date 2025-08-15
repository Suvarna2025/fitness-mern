import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import authRouter from './routes/auth.js';
import trainersRouter from './routes/trainers.js';
import classesRouter from './routes/classes.js';
import schedulesRouter from './routes/schedules.js';
import bookingsRouter from './routes/bookings.js';
import reviewsRouter from './routes/reviews.js';
import paymentsRouter from './routes/payments.js';
import recommendationsRouter from './routes/recommendations.js';

dotenv.config();
const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || '*', credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fitness_booking';
mongoose.connect(MONGODB_URI).then(() => console.log('MongoDB connected')).catch(console.error);

// Routes
app.use('/api/auth', authRouter);
app.use('/api/trainers', trainersRouter);
app.use('/api/classes', classesRouter);
app.use('/api/schedules', schedulesRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/payments', paymentsRouter);
app.use('/api/recommendations', recommendationsRouter);

app.get('/api/health', (_req, res) => res.json({ ok: true }));

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log('API running on :' + port));
