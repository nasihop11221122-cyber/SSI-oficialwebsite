import { useState } from "react";
import { Button } from '../common/Button';
import api from '../../services/api.js'
import toast from 'react-hot-toast'
import { Spinner } from "../common/Spinner.jsx";

export const EventForm = () => {

    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(null)
    const [formData, setFormData] = useState({
        title: "",
        desc: "",
        tag: "",
        category: "",
        date: "",
        media: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        // console.log(files, 'files data');

        if (files) {
            setFormData({
                ...formData,
                media: files[0]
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
        e.preventDefault();
        setLoading(true)

        try {
            const dataToSend = new FormData();

            //append mix data from formData to dataToSend
            for (const key in formData) {
                dataToSend.append(key, formData[key]);
            }
            console.log(dataToSend, 'data to send');

            const res = await api.post("/api/events", dataToSend);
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

            <div className="flex flex-col items-center gap-1">
                <label htmlFor="mediaUpload" className="cursor-pointer group relative">

                    {/* Circle Preview */}
                    <div className="w-20 h-20 rounded-full border-2 border-dashed border-cyan-400 flex items-center justify-center overflow-hidden bg-cyan-50 hover:border-cyan-600 transition">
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
                    <span className="absolute bottom-0 right-0 bg-cyan-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">✎</span>

                </label>

                <input
                    id="mediaUpload"
                    type="file"
                    name="media"
                    accept="image/*"
                    onChange={handleChange}
                    className="hidden"
                />

                <span className="text-xs text-gray-400">Upload Photo</span>
            </div>

            <div className="grid gap-2">
                <input type="text" name="title" placeholder="Event Title"
                    onChange={handleChange} required
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

                <textarea name="desc" placeholder="Enter Description"
                    onChange={handleChange} rows={2}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none" />
            </div>

            <div className="grid grid-cols-2 gap-2">
                <input type="text" name="tag" placeholder="Tag"
                    onChange={handleChange} required
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

                <select name="category" onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option>Select category</option>
                    <option>meetings</option>
                    <option>Seminars</option>
                    <option>trainings</option>
                    <option>Functions</option>
                </select>
            </div>

            <div className="grid grid-cols-2 gap-2">

                <input type="Date" name="date" placeholder="select Date"
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>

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
                        : mode === 'create' ? 'Create Event' : 'Edit Event'
                }

                title={mode === 'create' ? 'Creating Event' : 'Editing Event'}

            />

        </form>
    );
}