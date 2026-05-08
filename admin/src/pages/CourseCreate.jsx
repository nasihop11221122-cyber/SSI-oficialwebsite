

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
    level: "Beginner", duration: "", students: 0,
    about: "", whyEnroll: "",
    whatYouLearn: [{ title: "", caption: "" }],
    curriculum: [{ title: "", tags: "" }],
  };

  const [form, setForm] = useState(emptyForm);
  const [pageLoading, setPageLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  /* thumbnail */
  const [thumb, setThumb] = useState(null);
  const [thumbPreview, setThumbPreview] = useState(null);
  const [thumbSaved, setThumbSaved] = useState(false);

  /* other images: { type:"existing"|"new", file?, url?, preview } */
  const [otherImages, setOtherImages] = useState([]);
  const otherImagesRef = useRef(null);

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
          level: c.level ?? "Beginner",
          duration: c.duration ?? "",
          students: c.students ?? 0,
          about: c.about ?? "",
          whyEnroll: c.whyEnroll ?? "",
          whatYouLearn: c.whatYouLearn?.length ? c.whatYouLearn : [{ title: "", caption: "" }],
          curriculum: c.curriculum?.length
            ? c.curriculum.map(item => ({
              ...item,
              tags: Array.isArray(item.tags) ? item.tags.join(", ") : item.tags || "",
            }))
            : [{ title: "", tags: "" }],
        });
        if (c.thumbnail?.url) {
          setThumbPreview(c.thumbnail.url);
          setThumbSaved(true);
        }
        if (c.images?.length) {
          setOtherImages(c.images.map(img => ({
            type: "existing", url: img.url, publicId: img.publicId, preview: img.url,
          })));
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

  /* other images */
  const handleOtherImagesSelect = e => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const newImgs = files.map(file => ({ type: "new", file, preview: URL.createObjectURL(file) }));
    setOtherImages(prev => [...prev, ...newImgs]);
    e.target.value = "";
  };

  const removeOtherImage = idx => {
    setOtherImages(prev => {
      const item = prev[idx];
      if (item.type === "new") URL.revokeObjectURL(item.preview);
      return prev.filter((_, i) => i !== idx);
    });
  };

  /* whatYouLearn */
  const updateLearn = (idx, key, val) => {
    const list = [...form.whatYouLearn];
    list[idx][key] = val;
    setForm({ ...form, whatYouLearn: list });
  };
  const addLearn = () => setForm({ ...form, whatYouLearn: [...form.whatYouLearn, { title: "", caption: "" }] });
  const removeLearn = idx => setForm({ ...form, whatYouLearn: form.whatYouLearn.filter((_, i) => i !== idx) });

  /* curriculum */
  const updateCurriculum = (idx, key, val) => {
    const list = [...form.curriculum];
    list[idx][key] = val;
    setForm({ ...form, curriculum: list });
  };
  const addCurriculum = () => setForm({ ...form, curriculum: [...form.curriculum, { title: "", tags: "" }] });
  const removeCurriculum = idx => setForm({ ...form, curriculum: form.curriculum.filter((_, i) => i !== idx) });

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
      fd.append("level", form.level);
      fd.append("duration", form.duration);
      fd.append("students", form.students);
      fd.append("about", form.about);
      fd.append("whyEnroll", form.whyEnroll);
      fd.append("whatYouLearn", JSON.stringify(form.whatYouLearn));
      const curriculumFormatted = form.curriculum.map(item => ({
        title: item.title,
        tags: item.tags ? item.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
      }));
      fd.append("curriculum", JSON.stringify(curriculumFormatted));

      if (thumb instanceof File) fd.append("thumbnail", thumb);

      if (isUpdate) {
        const kept = otherImages
          .filter(img => img.type === "existing")
          .map(({ url, publicId }) => ({ url, publicId }));
        fd.append("existingImages", JSON.stringify(kept));
      }

      otherImages.filter(img => img.type === "new").forEach(img => fd.append("images", img.file));

      const { data } = isUpdate
        ? await api.put(`/api/updateCourse/${routeId}`, fd, { headers: { "Content-Type": "multipart/form-data" } })
        : await api.post("/api/createCourse", fd, { headers: { "Content-Type": "multipart/form-data" } });

      if (!data.success) throw new Error(data.message || "Unknown error");

      setMessage({ type: "success", text: isUpdate ? "Course updated successfully!" : "Course created successfully!" });
      if (!isUpdate) resetForm();
      setTimeout(() => setMessage({ type: "", text: "" }), 5000);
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
    otherImages.forEach(img => { if (img.type === "new") URL.revokeObjectURL(img.preview); });
    setOtherImages([]);
  };

  useEffect(() => {
    return () => {
      if (thumbPreview && !thumbSaved) URL.revokeObjectURL(thumbPreview);
      otherImages.forEach(img => { if (img.type === "new") URL.revokeObjectURL(img.preview); });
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

          {/* ── Other Images ──────────────────────────────────────── */}
          <Card icon={Images} title="Other Images">
            {otherImages.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-4">
                {otherImages.map((img, idx) => (
                  <div key={idx} className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-50" style={{ aspectRatio: "2/1" }}>
                    <img src={img.preview} alt={`Image ${idx + 1}`} className="w-full h-full object-cover" />
                    {isUpdate && (
                      <span className={`absolute bottom-1 left-1 text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded text-white ${img.type === "existing" ? "bg-black/45" : "bg-green-600/85"}`}>
                        {img.type === "existing" ? "saved" : "new"}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => removeOtherImage(idx)}
                      className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/80 text-white transition-colors"
                    >
                      <X size={9} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <input
              ref={otherImagesRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleOtherImagesSelect}
            />
            <button
              type="button"
              onClick={() => otherImagesRef.current?.click()}
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-colors"
            >
              <Images size={13} /> Add Images
            </button>
            <p className="text-[11px] text-gray-400 mt-2 m-0">Select multiple at once · 2:1 ratio recommended</p>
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

          {/* ── Course Details ────────────────────────────────────── */}
          <Card icon={BookOpen} title="Course Details">
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  name="level"
                  value={form.level}
                  onChange={handleField}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 bg-white outline-none focus:border-gray-400 transition-colors"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
                <Input name="duration" placeholder="Duration (e.g. 10 hours)" value={form.duration} onChange={handleField} />
              </div>
              <Input name="students" type="number" placeholder="Number of Students" value={form.students} onChange={handleField} />
              <Textarea name="about" placeholder="About the course" value={form.about} onChange={handleField} rows={3} />
              <Textarea name="whyEnroll" placeholder="Why should students enroll?" value={form.whyEnroll} onChange={handleField} rows={3} />
            </div>
          </Card>

          {/* ── What You Learn ────────────────────────────────────── */}
          <Card icon={CheckSquare} title="What You Learn">
            <div className="space-y-2">
              {form.whatYouLearn.map((item, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <Input
                    placeholder="Title"
                    value={item.title}
                    onChange={e => updateLearn(i, "title", e.target.value)}
                  />
                  <Input
                    placeholder="Caption"
                    value={item.caption}
                    onChange={e => updateLearn(i, "caption", e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeLearn(i)}
                    disabled={form.whatYouLearn.length === 1}
                    className="p-2 flex-shrink-0 rounded-lg border border-gray-200 bg-gray-50 text-gray-400 hover:bg-gray-900 hover:text-white hover:border-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addLearn}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-colors"
              >
                <Plus size={12} /> Add Item
              </button>
            </div>
          </Card>

          {/* ── Curriculum ───────────────────────────────────────── */}
          <Card icon={List} title="Curriculum">
            <div className="space-y-2">
              {form.curriculum.map((item, i) => (
                <div key={i} className="p-3 rounded-lg border border-gray-200 bg-gray-50 space-y-2">
                  <Input
                    placeholder="Section Title"
                    value={item.title}
                    onChange={e => updateCurriculum(i, "title", e.target.value)}
                  />
                  <Input
                    placeholder="Tags (comma separated e.g. HTML, CSS, JS)"
                    value={item.tags}
                    onChange={e => updateCurriculum(i, "tags", e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeCurriculum(i)}
                    disabled={form.curriculum.length === 1}
                    className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-gray-400 bg-white border border-gray-200 rounded-md hover:bg-gray-900 hover:text-white hover:border-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <X size={10} /> Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addCurriculum}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-colors"
              >
                <Plus size={12} /> Add Section
              </button>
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