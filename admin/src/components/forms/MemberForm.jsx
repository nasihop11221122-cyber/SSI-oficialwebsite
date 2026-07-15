import { useEffect, useState } from "react";
import { Edit } from 'lucide-react'
import { Button } from '../common/Button';
import api from '../../services/api.js'
import toast from 'react-hot-toast'
import { Spinner } from '../common/Spinner.jsx'

const emptyForm = {
    name: "",
    email: "",
    address: "",
    status: "Active",
    skill: "",
    experience: "",
    image: null,
};

export const MemberForm = ({ mode,
    initialData,
    closeModal,
    refreshMembers }) => {

    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState(emptyForm);

    const handleChange = (e) => {
        const { name, value, files } = e.target;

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
    };

    // reset / prefill form whenever the modal opens (create OR edit)
    useEffect(() => {
        try {
            if (mode === "edit" && initialData) {
                setFormData({ ...emptyForm, ...initialData });
                // initialData.image is a URL string from the backend, show it as preview
                setPreview(
                    typeof initialData.image === 'string' ? initialData.image : null
                );
            } else {
                setFormData(emptyForm);
                setPreview(null);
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
            for (const key in formData) {
                const value = formData[key];

                // only send the image if the user actually picked a new file.
                // if it's still the old URL string (unedited), skip it so we
                // don't overwrite the existing image on the backend.
                if (key === 'image') {
                    if (value instanceof File) {
                        dataToSend.append('image', value);
                    }
                    continue;
                }

                dataToSend.append(key, value ?? '');
            }

            if (mode === "create") {
                const res = await api.post("/members", dataToSend);
                toast.success(res.data.msg || 'Member created');
            }
            else {
                const resp = await api.put(`/members/${initialData._id}`, dataToSend);
                toast.success(resp.data.msg || 'Member updated');
            }

            refreshMembers();
            closeModal();

        } catch (error) {
            const msg = error?.response?.data?.msg || error?.message || 'Something went wrong';
            toast.error(msg);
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

            {/* Row 1 — Name */}
            <div className="grid gap-2">
                <input
                    type="text"
                    name="name"
                    placeholder="Member Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
            </div>

            {/* Row 2 — Email + Skill */}
            <div className="grid grid-cols-2 gap-2">
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />

                <select name="skill"
                    value={formData.skill}
                    onChange={handleChange}
                    required
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option value="">Select Skill</option>
                    <option>DIT</option>
                    <option>CIT</option>
                    <option>Web Design</option>
                    <option>Web Development</option>
                    <option>App Development</option>
                    <option>Graphic Design</option>
                    <option>Digital Marketing</option>
                    <option>Office Management</option>
                    <option>Freelancing</option>
                    <option>Other</option>
                </select>
            </div>

            {/* Row 3 — Experience + Status */}
            <div className="grid grid-cols-2 gap-2">
                <input
                    type="text"
                    name="experience"
                    placeholder="Experience (e.g. Fresh, 6 Months, 1 Year)"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />

                <select name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Permanent</option>
                </select>
            </div>

            {/* Row 4 — Address */}
            <textarea
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                rows={2}
                required
                className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
            />

            <Button
                type="submit"
                disabled={loading}
                className="w-full bg-cyan-600 text-white hover:bg-cyan-700 py-2 rounded-lg transition font-semibold text-sm mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                child={loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <Spinner size={4} color="white" />
                        {mode === 'create' ? 'Creating...' : 'Saving...'}
                    </span>
                )
                    : mode === 'create' ? 'Create Member' : 'Save Changes'
                }
                title={mode === 'create' ? 'Creating Member' : 'Editing Member'}
            />

        </form>
    );
}