import { Router } from 'express';
import mongoose from 'mongoose';
import Instructor from '../models/Instructor.js';
import Customer from '../models/Customer.js';
import Package from '../models/Package.js';
import ClassModel from '../models/Class.js';
import Attendance from '../models/Attendance.js';

const r = Router();
const isId = (id) => mongoose.isValidObjectId(id);

// ---------- Instructors ----------
r.get('/instructors', async (_req, res) => {
  const rows = await Instructor.find().sort({ createdAt: -1 });
  res.json(rows);
});
r.post('/instructors', async (req, res) => {
  const doc = await Instructor.create(req.body);
  res.status(201).json(doc);
});
r.delete('/instructors/:id', async (req, res) => {
  if (!isId(req.params.id)) return res.status(400).json({ message: 'Invalid id' });
  const doc = await Instructor.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  res.json({ ok: true });
});

// ---------- Customers ----------
r.get('/customers', async (_req, res) => {
  const rows = await Customer.find().sort({ createdAt: -1 });
  res.json(rows);
});
r.post('/customers', async (req, res) => {
  const doc = await Customer.create(req.body);
  res.status(201).json(doc);
});
r.patch('/customers/:id/toggle', async (req, res) => {
  const { id } = req.params;
  if (!isId(id)) return res.status(400).json({ message: 'Invalid id' });
  const doc = await Customer.findById(id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  doc.status = doc.status === 'Active' ? 'Expired' : 'Active';
  await doc.save();
  res.json(doc);
});
r.delete('/customers/:id', async (req, res) => {
  const { id } = req.params;
  if (!isId(id)) return res.status(400).json({ message: 'Invalid id' });
  const doc = await Customer.findByIdAndDelete(id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  res.json({ ok: true });
});

// ---------- Packages ----------
r.get('/packages', async (_req, res) => {
  const rows = await Package.find().sort({ createdAt: -1 });
  res.json(rows);
});
r.post('/packages', async (req, res) => {
  const payload = { ...req.body };
  if (payload.price != null) payload.price = Number(payload.price);
  if (payload.classes != null) payload.classes = Number(payload.classes);
  const doc = await Package.create(payload);
  res.status(201).json(doc);
});
r.delete('/packages/:id', async (req, res) => {
  const { id } = req.params;
  if (!isId(id)) return res.status(400).json({ message: 'Invalid id' });
  const doc = await Package.findByIdAndDelete(id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  res.json({ ok: true });
});

// ---------- Classes (Schedule) ----------
r.get('/classes', async (_req, res) => {
  const rows = await ClassModel.find().sort({ createdAt: -1 });
  res.json(rows);
});
r.post('/classes', async (req, res) => {
  const payload = { ...req.body };
  if (payload.capacity != null) payload.capacity = Number(payload.capacity);
  if (payload.enrolled != null) payload.enrolled = Number(payload.enrolled);
  const doc = await ClassModel.create(payload);
  res.status(201).json(doc);
});
r.delete('/classes/:id', async (req, res) => {
  const { id } = req.params;
  if (!isId(id)) return res.status(400).json({ message: 'Invalid id' });
  const doc = await ClassModel.findByIdAndDelete(id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  res.json({ ok: true });
});

// ---------- Attendance ----------
r.get('/attendance', async (_req, res) => {
  const rows = await Attendance.find().sort({ createdAt: -1 });
  res.json(rows);
});
r.post('/attendance', async (req, res) => {
  const doc = await Attendance.create(req.body);
  res.status(201).json(doc);
});
r.patch('/attendance/:id/toggle', async (req, res) => {
  const { id } = req.params;
  if (!isId(id)) return res.status(400).json({ message: 'Invalid id' });
  const doc = await Attendance.findById(id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  doc.status = doc.status === 'Present' ? 'Absent' : 'Present';
  await doc.save();
  res.json(doc);
});
r.delete('/attendance/:id', async (req, res) => {
  const { id } = req.params;
  if (!isId(id)) return res.status(400).json({ message: 'Invalid id' });
  const doc = await Attendance.findByIdAndDelete(id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  res.json({ ok: true });
});

export default r;
