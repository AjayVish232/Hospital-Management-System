import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';

const memoryUsers = [];

const isDbReady = () => mongoose.connection.readyState === 1;

const findUserByEmail = async (email) => {
  if (isDbReady()) {
    return User.findOne({ email });
  }
  return memoryUsers.find((user) => user.email === email);
};

const createUser = async (userData) => {
  if (isDbReady()) {
    return User.create(userData);
  }
  const newUser = { ...userData, _id: `${Date.now()}` };
  memoryUsers.push(newUser);
  return newUser;
};

const findUserById = async (id) => {
  if (isDbReady()) {
    return User.findById(id).select('-password');
  }
  return memoryUsers.find((user) => user._id === id);
};

export const register = async (req, res) => {
  try {
    const { name, email, password, role, phone, department } = req.body;
    const existingUser = await findUserByEmail(email);
    if (existingUser) return res.status(400).json({ message: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await createUser({
      name,
      email,
      password: hashedPassword,
      role: role || 'patient',
      phone,
      department
    });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await findUserByEmail(email);
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const me = async (req, res) => {
  try {
    const user = await findUserById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const { password, ...safeUser } = user.toObject ? user.toObject() : user;
    res.json(safeUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
