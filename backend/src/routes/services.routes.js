import express from 'express';
import {
    createService,
    getService,
    updateService,
    deleteService
} from '../controllers/service.controller.js';
import { uploadAny } from '../middlewares/multer.js';  // ← upload.any()

const router = express.Router();

// uploadAny handles: thumbnail + subImage_0_0 + subImage_0_1 + ... (any field)
router.post('/services', uploadAny, createService);
router.get('/services', getService);
router.put('/services/:id', uploadAny, updateService);
router.delete('/services/:id', deleteService);

export default router;