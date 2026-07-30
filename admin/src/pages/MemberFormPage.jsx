import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Send, ImageIcon, Info, Tags, CheckSquare
} from "lucide-react";
import api from "../services/api.js";
import ImageCropper from "../components/common/ImageCropper.jsx";

const SKILL_OPTIONS = [
  'DIT', 'CIT', 'Web Design', 'Web Development', 'App Development',
  'Graphic Design', 'Digital Marketing', 'Office Management', 'Freelancing', 'Other'
];

/* ── Atoms (same pattern as CourseForm) ──────────────────────────── */

const Card = ({ icon: Icon, title, children }) => (
  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
    <div className="flex items-center gap-2 px-5 py-3.5 border-b border-gray-100 bg-gray-50">
      <Icon size={13} className="text-gray-400" />
      <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">{title}</span>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const Input = ({ ...props }) => (
  <input
    {...props}
    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 bg-white outline-none focus:border-gray-400 placeholder:text-gray-400 transition-colors"
  />
);

const Textarea = ({ ...props }) => (
  <textarea
    {...props}
    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 bg-white outline-none focus:border-gray-400 placeholder:text-gray-400 transition-colors resize-y"
  />
);

/* ── Main ─────────────────────────────────────────────────────────── */

const MemberFormPage = () => {
  const { id: routeId } = useParams();
  const navigate = useNavigate();
  const isUpdate = routeId != "0";

  const emptyForm = {
    name: "", email: "", phone: "", role: "", experience: "",
    address: "", skills: [], active: true,
  };

  const [form, setForm] = useState(emptyForm);
  const [pageLoading, setPageLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  /* photo */
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoSaved, setPhotoSaved] = useState(false);

  /* ── Load on update ─────────────────────────────────────────────── */
  useEffect(() => {
    if (!isUpdate) return;
    const load = async () => {
      setPageLoading(true);
      try {
        const { data } = await api.get(`/members/${routeId}`);
        const m = data.member ?? data.data ?? data;
        setForm({
          name: m.name ?? "",
          email: m.email ?? "",
          phone: m.phone ?? "",
          role: m.role ?? "",
          experience: m.experience ?? "",
          address: m.address ?? "",
          skills: Array.isArray(m.skills) ? m.skills : [],
          active: m.active ?? true,
        });
        const img = m.image;
        const url = typeof img === "string" ? img : img?.secure_url || null;
        if (url) {
          setPhotoPreview(url);
          setPhotoSaved(true);
        }
      } catch {
        setMessage({ type: "error", text: "Could not load member data." });
      } finally {
        setPageLoading(false);
      }
    };
    load();
  }, [isUpdate, routeId]);

  /* ── Field handlers ────────────────────────────────────────────── */
  const handleField = e => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const toggleSkill = skill => {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  /* photo */
  const onPhotoPick = result => {
    const file = Array.isArray(result) ? result[0] : result;
    if (!file) return;
    if (photoPreview && !photoSaved) URL.revokeObjectURL(photoPreview);
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
    setPhotoSaved(false);
  };

  /* ── Submit ────────────────────────────────────────────────────── */
  const handleSubmit = async e => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: "", text: "" });
    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("email", form.email);
      fd.append("phone", form.phone);
      fd.append("role", form.role);
      fd.append("experience", form.experience);
      fd.append("address", form.address);
      fd.append("active", form.active ? "true" : "false");
      form.skills.forEach(skill => fd.append("skills", skill));

      if (photo instanceof File) fd.append("image", photo);

      const { data } = isUpdate
        ? await api.put(`/members/${routeId}`, fd, { headers: { "Content-Type": "multipart/form-data" } })
        : await api.post("/members", fd, { headers: { "Content-Type": "multipart/form-data" } });

      setMessage({ type: "success", text: isUpdate ? "Member updated successfully!" : "Member created successfully!" });

      if (!isUpdate) resetForm();
      setTimeout(() => setMessage({ type: "", text: "" }), 5000);
    } catch (err) {
      setMessage({ type: "error", text: err?.response?.data?.msg || err.message || "Something went wrong." });
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    if (photoPreview && !photoSaved) URL.revokeObjectURL(photoPreview);
    setPhoto(null);
    setPhotoPreview(null);
    setPhotoSaved(false);
  };

  useEffect(() => {
    return () => {
      if (photoPreview && !photoSaved) URL.revokeObjectURL(photoPreview);
    };
  }, []);

  /* ── Loading ───────────────────────────────────────────────────── */
  if (pageLoading) return (
    <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center font-[Instrument_Sans,sans-serif]">
      <p className="text-sm text-gray-400">Loading member…</p>
    </div>
  );

  /* ── Render ────────────────────────────────────────────────────── */
  return (
    <div className="w-full bg-gray-50 min-h-screen font-[Instrument_Sans,sans-serif]">
      <div className="max-w-3xl mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

        {/* Header */}
        <div className="border-b border-gray-200 pb-6 mb-8">
          <p className="text-[10px] text-gray-400 tracking-widest uppercase mb-1">Management / Members</p>
          <h1 className="text-3xl font-medium text-gray-900 tracking-tight m-0">
            {isUpdate ? "Update Member" : "Add New Member"}
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            {isUpdate ? "Edit member details below." : "Fill in the details to add a new member."}
          </p>
        </div>

        {/* Message */}
        {message.text && (
          <div className={`mb-6 px-4 py-3 rounded-lg text-sm border-l-4 ${message.type === "success" ? "bg-gray-50 border-gray-800 text-gray-700" : "bg-red-50 border-red-400 text-red-600"}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* ── Photo ──────────────────────────────────────────── */}
          <Card icon={ImageIcon} title="Photo">
            {photoPreview ? (
              <div className="relative w-40 h-40 mx-auto sm:mx-0 rounded-xl overflow-hidden border border-gray-200">
                <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                <ImageCropper accept="image/*" aspectRatio={1} cropShape="rect" showPreview={false} onChange={onPhotoPick}>
                  <button
                    type="button"
                    className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/40 text-transparent hover:text-white text-xs font-medium transition-colors"
                  >
                    Replace
                  </button>
                </ImageCropper>
              </div>
            ) : (
              <ImageCropper accept="image/*" aspectRatio={1} cropShape="rect" showPreview={false} onChange={onPhotoPick}>
                <div className="w-40 h-40 mx-auto sm:mx-0 flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors">
                  <div className="w-11 h-11 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center">
                    <ImageIcon size={18} className="text-gray-500" />
                  </div>
                  <div className="text-center px-2">
                    <p className="text-xs font-medium text-gray-600 m-0">Upload Photo</p>
                    <p className="text-[11px] text-gray-400 mt-0.5 m-0">Square preferred</p>
                  </div>
                </div>
              </ImageCropper>
            )}
          </Card>

          {/* ── Basic Information ─────────────────────────────────── */}
          <Card icon={Info} title="Basic Information">
            <div className="space-y-3">
              <Input name="name" placeholder="Member Name" value={form.name} onChange={handleField} required />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input name="email" type="email" placeholder="Email" value={form.email} onChange={handleField} required />
                <Input name="phone" type="tel" placeholder="Phone (optional)" value={form.phone} onChange={handleField} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input name="role" placeholder="Role" value={form.role} onChange={handleField} required />
                <Input name="experience" placeholder="Experience (e.g. 2 years)" value={form.experience} onChange={handleField} required />
              </div>

              <Textarea name="address" placeholder="Address" value={form.address} onChange={handleField} rows={2} required />

              <label className="flex items-center gap-2.5 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="active"
                  checked={form.active}
                  onChange={handleField}
                  className="w-3.5 h-3.5 accent-gray-900"
                />
                <span className="text-sm text-gray-600">Active member</span>
              </label>
            </div>
          </Card>

          {/* ── Skills ─────────────────────────────────────────────── */}
          <Card icon={Tags} title="Skills">
            <div className="flex flex-wrap gap-1.5">
              {SKILL_OPTIONS.map(skill => {
                const active = form.skills.includes(skill);
                return (
                  <button
                    type="button"
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                      active
                        ? "bg-gray-900 text-white border-gray-900"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </Card>

          {/* ── Submit ─────────────────────────────────────────────── */}
          <div className="flex gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={14} />
              {submitting ? (isUpdate ? "Updating…" : "Creating…") : (isUpdate ? "Update Member" : "Create Member")}
            </button>
            {!isUpdate && (
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-2.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors"
              >
                Reset
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
};

export default MemberFormPage;