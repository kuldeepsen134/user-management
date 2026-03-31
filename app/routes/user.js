import express from 'express'
import { createUser, getUsers } from '../controllers/user.js';
import { isMaster } from '../middlewares/auth.js';


const router = express.Router();

router.post('/', isMaster, createUser)

export default router