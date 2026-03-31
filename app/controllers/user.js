import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

import Master from "../models/master.js";
import User from "../models/user.js";
import { handleError, handleResponse } from "../utils/helper.js";

export const createUser = async (req, res) => {
  try {
    const { name, email, password, } = req.body;
    const existUser = await User.findOne({ email })
    if (existUser) {
      return handleError(res, 'This email are already registered.', 400)
    }
    const hash = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, password: hash, role: 'user', masterId: req.user._id })
    await newUser.save();
    handleResponse(res, user.toObject(), 201, 'User created successfully.')
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const createPublicUser = async (req, res) => {
  try {
    const { name, email, password, } = req.body;
    const existUser = await User.findOne({ email })
    if (existUser) {
      return handleError(res, 'This email are already registered.', 400)
    }
    const hash = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, password: hash, role: 'user', })
    await newUser.save();
    handleResponse(res, user.toObject(), 201, 'User created successfully.')
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const createMaster = async (req, res) => {
  try {
    const { name, email, password, } = req.body;
    const existMaster = await Master.findOne({ email })
    if (existMaster) {
      return handleError(res, 'This email are already registered.', 400)
    }
    const hash = await bcrypt.hash(password, 10)
    const newMaster = new Master({ name, email, password: hash, role: 'master' });
    await newMaster.save();
    handleResponse(res, newMaster.toObject(), 201, 'Master created successfully.')
  } catch (error) {
    handleError(res, error, 400)
  }
};


export const getOwnUsers = async (req, res) => {
  try {
    const user = await User.find({ masterId: req.user.id })
    handleResponse(res, user.toObject(), 201, 'reterieve users successfully.')
  } catch (error) {
     handleError(res, error, 400)
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const user = await User.find({ })
    handleResponse(res, user.toObject(), 201, 'reterieve users successfully.')
  } catch (error) {
     handleError(res, error, 400)
  }
};
