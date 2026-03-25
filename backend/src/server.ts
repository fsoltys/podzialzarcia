import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import Group from './models/Group';
import Bill from './models/Bill';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
// 1. Create a new Group
app.post('/api/groups', async (req, res) => {
  try {
    const { name, members } = req.body;
    const group = new Group({ name, members: members || [] });
    await group.save();
    res.status(201).json(group);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create group' });
  }
});

// 2. Get all Groups
app.get('/api/groups', async (req, res) => {
  try {
    const groups = await Group.find().sort({ createdAt: -1 });
    res.json(groups);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch groups' });
  }
});

// 3. Get single Group
app.get('/api/groups/:id', async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });
    res.json(group);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch group' });
  }
});

// 4. Update Group members
app.put('/api/groups/:id', async (req, res) => {
  try {
    const { name, members } = req.body;
    const group = await Group.findByIdAndUpdate(req.params.id, { name, members }, { new: true });
    res.json(group);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update group' });
  }
});

// 5. Create a Bill in a Group
app.post('/api/groups/:id/bills', async (req, res) => {
  try {
    const { title, items, sharedFees, discounts, date } = req.body;
    const bill = new Bill({
      groupId: req.params.id,
      title: title || 'Nowy Rachunek',
      date: date || new Date(),
      items: items || [],
      sharedFees: sharedFees || [],
      discounts: discounts || []
    });
    await bill.save();
    res.status(201).json(bill);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create bill' });
  }
});

// 6. Get all Bills for a Group
app.get('/api/groups/:id/bills', async (req, res) => {
  try {
    const bills = await Bill.find({ groupId: req.params.id }).sort({ date: -1 });
    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bills' });
  }
});

// 7. Get single Bill
app.get('/api/bills/:id', async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);
    if (!bill) return res.status(404).json({ error: 'Bill not found' });
    res.json(bill);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bill' });
  }
});

const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/podzialzarcia';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Backend is running on port ${PORT}`));
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB', err);
  });
