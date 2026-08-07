import { useState, useEffect } from "react";
import { Edit } from 'lucide-react'
import { Button } from '../common/Button';
import api from '../../services/api.js'
import toast from 'react-hot-toast'
import { Spinner } from '../common/Spinner.jsx'
import ImageCropper from '../common/ImageCropper.jsx'

const SKILL_OPTIONS = [
    'DIT','Web Development', 'App Development', 'Graphic Design',
    'CIT', 'Digital Marketing', 'Office Management', '3d Modeling'
];

const emptyForm = {
    name: "",
    email: "",
    phone: "",
    role: "",
    skills: [],
    address: "",
    experience: "",
    active: true,
    image: null,
};

export const MemberForm = ({ mode, initialData, closeModal, refreshMembers }) => {

    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState(emptyForm);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setFormData(prev => ({ ...prev, [name]: checked }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleCroppedImage = (files) => {
        const file = files?.[0];
        if (file) {
            setFormData(prev => ({ ...prev, image: file }));
            setPreview(URL.createObjectURL(file));
        }
    };

    const toggleSkill = (skill) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.includes(skill)
                ? prev.skills.filter(s => s !== skill)
                : [...prev.skills, skill]
        }));
    };

    useEffect(() => {
        try {
            if (mode === "edit" && initialData) {
                setFormData({
                    ...emptyForm,
                    ...initialData,
                    skills: Array.isArray(initialData.skills) ? initialData.skills : [],
                });

                const img = initialData.image;
                const previewUrl = typeof img === "string" ? img : img?.secure_url || null;
                setPreview(previewUrl);
            } else {
                setFormData(emptyForm);
                setPreview(null);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }, [mode, initialData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)

        try {
            const dataToSend = new FormData();

            dataToSend.append('name', formData.name ?? '');
            dataToSend.append('email', formData.email ?? '');
            dataToSend.append('phone', formData.phone ?? '');
            dataToSend.append('role', formData.role ?? '');
            dataToSend.append('address', formData.address ?? '');
            dataToSend.append('experience', formData.experience ?? '');
            dataToSend.append('active', formData.active ? 'true' : 'false');

            formData.skills.forEach(skill => dataToSend.append('skills', skill));

            if (formData.image instanceof File) {
                dataToSend.append('image', formData.image);
            }

            if (mode === "create") {
                const res = await api.post("/members", dataToSend);
                toast.success(res.data.msg || 'Member created');
            } else {
                const resp = await api.put(`/members/${initialData._id}`, dataToSend);
                toast.success(resp.data.msg || 'Member updated');
            }

            refreshMembers();
            closeModal();

        } catch (error) {
            const msg = error?.response?.data?.msg || error?.message || 'Something went wrong';
            toast.error(msg);
        } finally {
            setLoading(false)
        }
    };

return (
  <div className="w-full">
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl mx-auto bg-white rounded-2xl p-5 space-y-4"
    >
      {/* Image */}
      <div className="flex justify-center">
        <div className="flex flex-col items-center gap-2">
          <ImageCropper
            aspectRatio={1}
            cropShape="rect"
            showPreview={false}
            onChange={handleCroppedImage}
          >
            <div className="relative cursor-pointer">
              <div className="w-120 h-50 rounded-xl border-4 border-white shadow-md overflow-hidden bg-gray-100 flex items-center justify-center">
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl">📷</span>
                )}

                <span className="absolute bottom-2 right-2 bg-cyan-600 text-white rounded-full w-7 h-7 flex items-center justify-center shadow">
                  <Edit size={14} />
                </span>
              </div>
            </div>
          </ImageCropper>

          <p className="text-xs text-gray-500">
            Upload Member Photo
          </p>
        </div>
      </div>

      {/* Name + Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input
          type="text"
          name="name"
          placeholder="Member Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>

      {/* Phone + Address */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500"
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>

      {/* Role + Experience */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input
          type="text"
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500"
        />

        <input
          type="text"
          name="experience"
          placeholder="Experience"
          value={formData.experience}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>

      {/* Skills */}
      <div className="border border-gray-300 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          Skills
        </h3>

        <div className="flex flex-wrap gap-2">
          {SKILL_OPTIONS.map((skill) => {
            const active = formData.skills.includes(skill);

            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                  active
                    ? "bg-cyan-600 text-white border-cyan-600"
                    : "bg-white text-gray-700 border-gray-300 hover:border-cyan-600"
                }`}
              >
                {skill}
              </button>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t border-gray-200">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="active"
              checked={formData.active}
              onChange={handleChange}
              className="w-4 h-4 accent-cyan-600"
            />
            <span className="text-sm font-medium text-gray-700">
              Active Member
            </span>
          </label>
        </div>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-2.5 rounded-xl text-sm font-semibold transition disabled:opacity-60"
        child={
          loading ? (
            <span className="flex items-center justify-center gap-2">
              <Spinner size={4} color="white" />
              {mode === "create" ? "Creating..." : "Saving..."}
            </span>
          ) : mode === "create" ? (
            "Create Member"
          ) : (
            "Save Changes"
          )
        }
        title={mode === "create" ? "Creating Member" : "Editing Member"}
      />
    </form>
  </div>
);
} 