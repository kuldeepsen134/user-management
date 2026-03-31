import express from 'express'
import { createPublicUser } from '../controllers/user.js';


const router = express.Router();


router.post('/auth/signup', createPublicUser);

export default router;