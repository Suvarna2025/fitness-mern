import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { hash, compare } from '../utils/hash.js';

const router = Router();

router.post('/register', async (req,res) => {
  const { name, email, password, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already used' });
  const user = await User.create({ name, email, passwordHash: hash(password), role: role || 'user' });
  const access = jwt.sign({ role: user.role }, process.env.JWT_ACCESS_SECRET, { subject: String(user._id), expiresIn: '15m' });
  const refresh = jwt.sign({ type: 'refresh' }, process.env.JWT_REFRESH_SECRET, { subject: String(user._id), expiresIn: '7d' });
  res.json({ user: { id: user._id, name, email, role: user.role }, access, refresh });
});

router.post('/login', async (req,res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !compare(password, user.passwordHash)) return res.status(400).json({ message: 'Invalid credentials' });
  const access = jwt.sign({ role: user.role }, process.env.JWT_ACCESS_SECRET, { subject: String(user._id), expiresIn: '15m' });
  const refresh = jwt.sign({ type: 'refresh' }, process.env.JWT_REFRESH_SECRET, { subject: String(user._id), expiresIn: '7d' });
  res.json({ user: { id: user._id, name: user.name, email, role: user.role }, access, refresh });
});

router.post('/refresh', async (req,res) => {
  const { token } = req.body;
  try {
    const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const access = jwt.sign({ }, process.env.JWT_ACCESS_SECRET, { subject: payload.sub, expiresIn: '15m' });
    res.json({ access });
  } catch (e) {
    res.status(400).json({ message: 'Invalid refresh token' });
  }
});

export default router;
