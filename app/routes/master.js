import express from 'express'
import { createMaster, getOwnUsers, } from '../controllers/user.js';
import { isMaster, isSuperAdmin } from '../middlewares/auth.js';

import { loginMaster, loginSuperAdmin } from '../controllers/auth/auth.js';


const router = express.Router();

router.post('/superadmin/master', isSuperAdmin, createMaster)
router.get('/master/users', isMaster, getOwnUsers)
router.get('/data', isSuperAdmin, getOwnUsers)



router.post('/master/login', loginMaster)
router.post('/superadmin/login', loginSuperAdmin)


export default router