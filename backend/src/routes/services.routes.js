import express from 'express';
import { createService, deleteService, getService, updateService } from '../controllers/service.controller.js';
import upload from '../middlewares/multer.js'

const router = express.Router();



router.post('/services', upload.single('image'), createService);
router.get('/services', getService);
router.delete('/services/:id', deleteService);
router.put('/services/:id', upload.single('image'), updateService);




export default router