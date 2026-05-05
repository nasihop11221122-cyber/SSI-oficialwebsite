import { useState } from "react";
import { Button } from '../common/Button';
import api from '../../services/api.js'
import toast from 'react-hot-toast'

export const ResultForm = () => {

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

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const dataToSend = new FormData();

            //append mix data from formData to dataToSend
            for (const key in formData) {
                dataToSend.append(key, formData[key]);
            }
            console.log(dataToSend, 'data to send');

            const res = await api.post("/api/courses", dataToSend);
            // console.log(res.data);
            toast.success(res.data.msg);

        } catch (error) {
            toast.error(error.message);
        }
        finally {
            setLoading(false);
        }
    };

    // No outer wrapper — Modal provides the container
    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">

            <div className="grid gap-2">
                <input type="text" name="title" placeholder="Course Title"
                    onChange={handleChange} required
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>

            <div className="grid grid-cols-2 gap-2">
                <select name="category" onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option disabled>Select category</option>
                    <option>Web dev</option>
                    <option>3D Modeling</option>
                    <option>Graphics</option>
                    <option>Office</option>
                </select>

                <select name="level" onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option value="">Select Level</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                </select>
            </div>

            <div className="grid grid-cols-3 gap-2">
                <input type="text" name="duration" placeholder="Duration"
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

                <input type="number" name="students" placeholder="Students Enrolled"
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

                <input type="number" step="0.1" name="rating" placeholder="Rating"
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>

            <div className="grid grid-cols-2 gap-2">
                <input type="text" name="price" placeholder="Price (PKR)"
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

                <input type="file" name="image" multiple
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>

            <textarea name="desc" placeholder="Course Description"
                onChange={handleChange} rows={2}
                className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none" />

            <input type="text" name="tags" placeholder="Tags (comma separated)"
                onChange={handleChange}
                className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

            <Button
                type="submit"
                className="w-full bg-cyan-600 text-white hover:bg-cyan-700 py-2 rounded-lg transition font-semibold text-sm mt-1"
                child={
                    loading ? (
                        <span className="flex items-center justify-center gap-2">
                            <Spinner size={4} color="white" />
                            Creating...
                        </span>
                    )
                        : mode === 'create' ? 'Create Result' : 'Edit Result'
                }

                title={mode === 'create' ? 'Creating Result' : 'Editing Result'}

            />

        </form>
    );
}