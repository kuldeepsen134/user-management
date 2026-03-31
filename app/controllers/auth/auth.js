import Master from "../../models/master.js";
import User from "../../models/user.js";
import { handleError, handleResponse, } from "../../utils/helper.js";

import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'


export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email }).select("-password -__v")
    if (!user) {
      return handleError(res, 'Invailid email address', 400)
    }
    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return handleError(res, 'Invailid creadentials', 400)
    }
    const token = jwt.sign({ id: user.id }, process.env.JWT_SEACREATE, { expiresIn: process.env.JWT_EXPIN })
    const userResponse = user.toObject()
    delete userResponse.password
    return handleResponse(res, { token, ...userResponse }, 200, 'User loggedIn successfully')
  } catch (error) {
    return handleError(res, error, 400)
  }
}

export const loginMaster = async (req, res) => {
  try {
    const { email, password } = req.body
    const master = await Master.findOne({ email }).select("-password -__v")
    if (!master) {
      return handleError(res, 'Invailid email address', 400)
    }
    const match = await bcrypt.compare(password, master.password)
    if (!match) {
      return handleError(res, 'Invailid creadentials', 400)
    }
    const token = jwt.sign({ id: master.id }, process.env.JWT_SEACREATE, { expiresIn: process.env.JWT_EXPIN })
    const masterResponse = master.toObject()
    delete masterResponse.password
    return handleResponse(res, { token, ...masterResponse }, 200, 'User loggedIn successfully')
  } catch (error) {
    return handleError(res, error, 400)
  }
}

export const loginSuperAdmin = async (req, res) => {
  try {
    const { email, password } = req.body
    if (email !== 'superadmin@gmail.com') {
      return handleError(res, 'Invailid email address', 400)
    }
    if (password !== '123456') {
      return handleError(res, 'Invailid password', 400)
    }
    const token = jwt.sign({ email, role: 'superadmin' }, process.env.JWT_SEACREATE, { expiresIn: process.env.JWT_EXPIN })
    return handleResponse(res, { token, }, 200, 'Superadmin loggedIn successfully')
  } catch (error) {
    return handleError(res, error, 400)
  }
}