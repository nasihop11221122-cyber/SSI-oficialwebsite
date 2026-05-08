import Service from '../models/Service.js'
import cloudinary from '../config/cloudinary.js';
import fs from 'fs'



export const createService = async (req, res) => {
    // console.log(req.body.title, 'title');
    const { title, desc, tags } = req.body;
    const imagePath = req.file.path;

    try {
        let onlinePicurl;

        if (imagePath) {
            const cloudResp = await cloudinary.uploader.upload(imagePath);
            onlinePicurl = cloudResp.secure_url;

            fs.unlinkSync(imagePath);
        }

        const existService = await Service.findOne({ title: title })
        if (existService) {
            res.status(401).json({ msg: 'This service Already Created with This title', success: false })
        }

        const newService = await Service.create({
            title,
            desc,
            tags,
            image: onlinePicurl
        })

        return res.status(201).json({
            msg: 'Service created successfully',
            success: true,
            service: newService
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getService = async (req, res) => {
    try {

        const AllServices = await Service.find();
        // console.log(AllServices, 'all services');

        res.status(200).json({
            msg: "found All services",
            AllServices: AllServices
        })

    }

    catch (error) {
        res.status(500).json(error.message)
    }

}

export const updateService = async (req, res) => {
    const { id } = req.params;
    const { title, desc, tags } = req.body;

    try {
        let onlinePicurl;
        if (req.file) {
            let imagePath = req.file.path;

            const cloudResp = await cloudinary.uploader.upload(imagePath);
            onlinePicurl = cloudResp.secure_url;

            file.unlinkSync(imagePath);
        }

        const updateData = {
            title,
            desc,
            tags,
        }

        if (onlinePicurl) {
            updateData.image = onlinePicurl;
        }
        const updateService = await Service.findByIdAndUpdate(id, updateData, { new: true });

        if (!updateService) {
            return res.status(404).json({ msg: 'Service not found', success: false });
        }

        return res.status(200).json({ msg: 'service updated', updateService, success: true })
    }
    catch (error) {
        res.status(500).json(error.message);
    }
}

export const deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        await Service.findByIdAndDelete(id);

        res.status(200).json({ msg: 'course deleted successfully', success: true })
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}