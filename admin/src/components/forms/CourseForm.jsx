import { useEffect, useState } from "react";
import { Edit } from 'lucide-react'
import { Button } from '../common/Button';
import api from '../../services/api.js'
import toast from 'react-hot-toast'
import { Spinner } from '../common/Spinner.jsx'

export const CourseForm = ({ mode,
    initialData,
    closeModal,
    refreshCourses }) => {

    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(null)
    const [formData, setFormData] = useState({
        title: "",
        category: "",
        level: "",
        duration: "",
        students: "",
        rating: "",
        price: "",
        desc: "",
        tags: "",
        image: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        // console.log(files, 'files data');

        if (files) {
            setFormData({
                ...formData,
                image: files[0]
            });
            setPreview(URL.createObjectURL(files[0]));

        }
        else {
            setFormData({
                ...formData, [name]: value,
            })
        }
        // console.log(formData);
    };

    // for updating...
    useEffect(() => {
        try {
            if (mode === "edit" && initialData) {
                setFormData(initialData)
            }
        }
        catch (error) {
            toast.error(error.message)
        }
    }, [mode, initialData])


    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)

        try {
            const dataToSend = new FormData();
            //append mix data from formData to dataToSend
            for (const key in formData) {
                dataToSend.append(key, formData[key]);
            }

            if (mode === "create") {

                // console.log(dataToSend, 'data to send');
                const res = await api.post("/api/courses", dataToSend);
                // console.log(res.data);
                toast.success(res.data.msg);
            }
            else {
                const resp = await api.put(`/api/courses/${initialData._id}`, dataToSend);
                toast.success(resp.data.msg);
            }

            refreshCourses();
            closeModal();


        } catch (error) {
            toast.error(error.message);
        }
        finally {
            setLoading(false)
        }
    };


    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">

            <div className="flex flex-col items-center gap-1">
                <label htmlFor="mediaUpload" className="cursor-pointer group relative">

                    {/* Circle Preview */}
                    <div className="w-30 h-30 rounded-full border-2 border-dashed border-cyan-400 flex items-center justify-center overflow-hidden bg-cyan-50 hover:border-cyan-600 transition">
                        {preview ? (
                            <img
                                src={preview}
                                alt="Preview"
                                className="w-full h-full object-cover rounded-full"
                            />
                        ) : (
                            <span className="text-3xl">📷</span>
                        )}
                    </div>

                    {/* Small edit badge */}
                    <span className="absolute bottom-0 right-0 bg-cyan-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"><Edit /></span>
                </label>

                <input
                    id="mediaUpload"
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                    className="hidden"
                />
                <span className="text-xs text-gray-400">Upload Photo</span>
            </div>

            <div className="grid gap-2">
                <input type="text" name="title" placeholder="Course Title"
                    value={formData.title}
                    onChange={handleChange} required
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>

            <div className="grid grid-cols-2 gap-2">
                <select name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option>Select category</option>
                    <option>Web dev</option>
                    <option>3D Modeling</option>
                    <option>Graphics</option>
                    <option>Office</option>
                </select>

                <select name="level"
                    value={formData.level}
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option value="">Select Level</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                </select>
            </div>

            <div className="grid grid-cols-3 gap-2">
                <input type="text" name="duration" placeholder="Duration"
                    value={formData.duration}
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

                <input type="number" name="students" placeholder="Students Enrolled"
                    value={formData.students}
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

                <input type="number" step="0.1" name="rating" maxLength={5} placeholder="Rating"
                    value={formData.rating}
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>

            <div className="grid grid-cols-2 gap-2">
                <input type="text" name="price" placeholder="Price (PKR)"
                    value={formData.price}
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>

            <textarea name="desc" placeholder="Course Description"
                value={formData.desc}
                onChange={handleChange} rows={2}
                className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none" />

            <input type="text" name="tags" placeholder="Tags (comma separated)"
                value={formData.tags}
                onChange={handleChange}
                className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

            <Button
                type="submit"
                className="w-full bg-cyan-600 text-white hover:bg-cyan-700 py-2 rounded-lg transition font-semibold text-sm mt-1"
                child={loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <Spinner size={4} color="white" />
                        Creating...
                    </span>
                )
                    : mode === 'create' ? 'Create Course' : 'Edit Course'
                }
                title={mode === 'create' ? 'Creating Course' : 'Editing Course'}
            />

        </form>
    );
}