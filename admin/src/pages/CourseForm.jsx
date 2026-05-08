

import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    Plus, X, Save, Send, Images, ImageIcon,
    Info, BookOpen, List, CheckSquare, AlignLeft
} from "lucide-react";
import api from "../services/api.js";
import ImageCropper from "../components/common/ImageCropper.jsx";

const font = "Instrument Sans, sans-serif";

/* ── Atoms ─────────────────────────────────────────────────────────── */

const Card = ({ icon: Icon, title, children }) => (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3.5 border-b border-gray-100 bg-gray-50">
            <Icon size={13} className="text-gray-400" />
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">{title}</span>
        </div>
        <div className="p-5">{children}</div>
    </div>
);

const SectionLabel = ({ children }) => (
    <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-2">{children}</p>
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

/* ── Main ───────────────────────────────────────────────────────────── */

const CourseForm = () => {
    const { id: routeId } = useParams();
    const navigate = useNavigate();
    const isUpdate = routeId != "0"

    const emptyForm = {
        slug: "", category: "", featured: false,
        title: "", subtitle: "", description: "",
    };

    const [form, setForm] = useState(emptyForm);
    const [pageLoading, setPageLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    /* thumbnail */
    const [thumb, setThumb] = useState(null);
    const [thumbPreview, setThumbPreview] = useState(null);
    const [thumbSaved, setThumbSaved] = useState(false);



    /* ── Load on update ────────────────────────────────────────────── */
    useEffect(() => {
        if (!isUpdate) return;
        const load = async () => {
            setPageLoading(true);
            try {
                const { data } = await api.get(`/api/getCourse/${routeId}`);
                if (!data.success) return;
                const c = data.data;
                setForm({
                    slug: c.slug ?? "",
                    category: c.category ?? "",
                    featured: c.featured ?? false,
                    title: c.title ?? "",
                    subtitle: c.subtitle ?? "",
                    description: c.description ?? "",
      
                });
                if (c.thumbnail?.url) {
                    setThumbPreview(c.thumbnail.url);
                    setThumbSaved(true);
                }
            
            } catch {
                setMessage({ type: "error", text: "Could not load course data." });
            } finally {
                setPageLoading(false);
            }
        };
        load();
    }, [isUpdate, routeId]);

    /* ── Field handlers ─────────────────────────────────────────────── */
    const handleField = e => {
        const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setForm({ ...form, [e.target.name]: val });
    };

    /* thumbnail */
    const onThumbPick = result => {
        const file = Array.isArray(result) ? result[0] : result;
        if (!file) return;
        if (thumbPreview && !thumbSaved) URL.revokeObjectURL(thumbPreview);
        setThumb(file);
        setThumbPreview(URL.createObjectURL(file));
        setThumbSaved(false);
    };

    const removeThumb = () => {
        if (thumbPreview && !thumbSaved) URL.revokeObjectURL(thumbPreview);
        setThumb(null);
        setThumbPreview(null);
        setThumbSaved(false);
    };

    /* ── Submit ─────────────────────────────────────────────────────── */
    const handleSubmit = async e => {
        e.preventDefault();
        setSubmitting(true);
        setMessage({ type: "", text: "" });
        try {
            const fd = new FormData();
            fd.append("slug", form.slug);
            fd.append("category", form.category);
            fd.append("featured", form.featured);
            fd.append("title", form.title);
            fd.append("subtitle", form.subtitle);
            fd.append("description", form.description);

            if (thumb instanceof File) fd.append("thumbnail", thumb);

            const { data } = isUpdate
                ? await api.put(`/api/updateCourse/${routeId}`, fd, { headers: { "Content-Type": "multipart/form-data" } })
                : await api.post("/api/createCourse", fd, { headers: { "Content-Type": "multipart/form-data" } });

            if (!data.success) throw new Error(data.message || "Unknown error");

            setMessage({ type: "success", text: isUpdate ? "Course updated successfully!" : "Course created successfully!" });
            if (!isUpdate) resetForm();
            setTimeout(() => setMessage({ type: "", text: "" }), 5000);
            navigate("/courses")
        } catch (err) {
            setMessage({ type: "error", text: err?.response?.data?.message || err.message || "Something went wrong." });
        } finally {
            setSubmitting(false);
        }
    };

    const resetForm = () => {
        setForm(emptyForm);
        if (thumbPreview && !thumbSaved) URL.revokeObjectURL(thumbPreview);
        setThumb(null);
        setThumbPreview(null);
        setThumbSaved(false);
    };

    useEffect(() => {
        return () => {
            if (thumbPreview && !thumbSaved) URL.revokeObjectURL(thumbPreview);
        };
    }, []);

    /* ── Loading ─────────────────────────────────────────────────────── */
    if (pageLoading) return (
        <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center font-[Instrument_Sans,sans-serif]">
            <p className="text-sm text-gray-400">Loading course…</p>
        </div>
    );

    /* ── Render ─────────────────────────────────────────────────────── */
    return (
        <div className="w-full bg-gray-50 min-h-screen font-[Instrument_Sans,sans-serif]">
            <div className="max-w-3xl mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

                {/* Header */}
                <div className="border-b border-gray-200 pb-6 mb-8">
                    <p className="text-[10px] text-gray-400 tracking-widest uppercase mb-1">Management / Courses</p>
                    <h1 className="text-3xl font-medium text-gray-900 tracking-tight m-0">
                        {isUpdate ? "Update Course" : "Create Course"}
                    </h1>
                    <p className="text-sm text-gray-400 mt-1">
                        {isUpdate ? "Edit course details below." : "Fill in the details to publish a new course."}
                    </p>
                </div>

                {/* Message */}
                {message.text && (
                    <div className={`mb-6 px-4 py-3 rounded-lg text-sm border-l-4 ${message.type === "success" ? "bg-gray-50 border-gray-800 text-gray-700" : "bg-red-50 border-red-400 text-red-600"}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* ── Thumbnail ─────────────────────────────────────────── */}
                    <Card icon={ImageIcon} title="Thumbnail">
                        {thumbPreview ? (
                            <div className="relative w-full rounded-xl overflow-hidden border border-gray-200" style={{ aspectRatio: "2/1" }}>
                                <img src={thumbPreview} alt="Thumbnail" className="w-full h-full object-cover" />
                                <button
                                    type="button"
                                    onClick={removeThumb}
                                    className="absolute top-2.5 right-2.5 w-7 h-7 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/80 text-white transition-colors"
                                >
                                    <X size={12} />
                                </button>
                                <ImageCropper accept="image/*" aspectRatio={2} cropShape="rect" showPreview={false} onChange={onThumbPick}>
                                    <button
                                        type="button"
                                        className="absolute top-2.5 right-12 px-2.5 py-1 text-[11px] font-medium text-white bg-black/50 hover:bg-black/80 rounded-md transition-colors"
                                    >
                                        Replace
                                    </button>
                                </ImageCropper>
                            </div>
                        ) : (
                            <ImageCropper accept="image/*" aspectRatio={2} cropShape="rect" showPreview={false} onChange={onThumbPick}>
                                <div
                                    className="w-full flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
                                    style={{ aspectRatio: "2/1" }}
                                >
                                    <div className="w-11 h-11 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center">
                                        <ImageIcon size={18} className="text-gray-500" />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm font-medium text-gray-600 m-0">Upload Thumbnail</p>
                                        <p className="text-xs text-gray-400 mt-0.5 m-0">2:1 ratio recommended</p>
                                    </div>
                                </div>
                            </ImageCropper>
                        )}
                    </Card>

                  

                    {/* ── Basic Info ────────────────────────────────────────── */}
                    <Card icon={Info} title="Basic Information">
                        <div className="space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <Input name="slug" placeholder="Slug (e.g. react-for-beginners)" value={form.slug} onChange={handleField} required />
                                <Input name="category" placeholder="Category" value={form.category} onChange={handleField} required />
                            </div>
                            <Input name="title" placeholder="Course Title" value={form.title} onChange={handleField} required />
                            <Input name="subtitle" placeholder="Subtitle" value={form.subtitle} onChange={handleField} />
                            <Textarea name="description" placeholder="Description" value={form.description} onChange={handleField} rows={3} />
                            <label className="flex items-center gap-2.5 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    name="featured"
                                    checked={form.featured}
                                    onChange={handleField}
                                    className="w-3.5 h-3.5 accent-gray-900"
                                />
                                <span className="text-sm text-gray-600">Featured Course</span>
                            </label>
                        </div>
                    </Card>


                    {/* ── Submit ───────────────────────────────────────────── */}
                    <div className="flex gap-3 pt-1">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Send size={14} />
                            {submitting ? (isUpdate ? "Updating…" : "Creating…") : (isUpdate ? "Update Course" : "Create Course")}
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

export default CourseForm;