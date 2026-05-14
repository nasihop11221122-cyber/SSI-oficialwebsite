import express from 'express'
import app from '../app.js'
import { Signup, Login, UserInfo, Logout, GoogelLogin, } from '../controllers/auth.controllers.js'
import { checkToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/auth/signup', Signup);
router.post('/auth/login', Login);
router.post('/auth/google', GoogelLogin)
router.get('/auth/getMe', checkToken, UserInfo);
router.post('/auth/logout', Logout);



export default router