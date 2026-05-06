


import { useState, useEffect } from "react";
import api from "../services/api.js";

const CourseCreate = () => {
  const [formData, setFormData] = useState({
    slug: "",
    category: "",
    featured: false,
    title: "",
    subtitle: "",
    description: "",
    thumbnail: null,
    level: "Beginner",
    duration: "",
    students: 0,
    about: "",
    whatYouLearn: [{ title: "", caption: "" }],
    curriculum: [{ title: "", tags: "" }], // tags = comma-separated string in UI, sent as array
    whyEnroll: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [thumbnailPreview, setThumbnailPreview] = useState(null);

  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleThumbnail = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, thumbnail: file });
      setThumbnailPreview(URL.createObjectURL(file));
    }
  };

  // ----- What You Learn -----
  const handleLearnChange = (index, field, value) => {
    const updated = [...formData.whatYouLearn];
    updated[index][field] = value;
    setFormData({ ...formData, whatYouLearn: updated });
  };

  const addLearn = () => {
    setFormData({
      ...formData,
      whatYouLearn: [...formData.whatYouLearn, { title: "", caption: "" }],
    });
  };

  const removeLearn = (index) => {
    const updated = [...formData.whatYouLearn];
    updated.splice(index, 1);
    setFormData({ ...formData, whatYouLearn: updated });
  };

  // ----- Curriculum -----
  const handleCurriculumChange = (index, field, value) => {
    const updated = [...formData.curriculum];
    updated[index][field] = value;
    setFormData({ ...formData, curriculum: updated });
  };

  const addCurriculum = () => {
    setFormData({
      ...formData,
      curriculum: [...formData.curriculum, { title: "", tags: "" }],
    });
  };

  const removeCurriculum = (index) => {
    const updated = [...formData.curriculum];
    updated.splice(index, 1);
    setFormData({ ...formData, curriculum: updated });
  };

  // Convert curriculum tags from comma string → array before sending
  const buildFormData = () => {
    const fd = new FormData();
    fd.append("slug", formData.slug);
    fd.append("category", formData.category);
    fd.append("featured", formData.featured);
    fd.append("title", formData.title);
    fd.append("subtitle", formData.subtitle);
    fd.append("description", formData.description);
    fd.append("level", formData.level);
    fd.append("duration", formData.duration);
    fd.append("students", formData.students);
    fd.append("about", formData.about);
    fd.append("whyEnroll", formData.whyEnroll);

    // whatYouLearn → JSON array
    fd.append("whatYouLearn", JSON.stringify(formData.whatYouLearn));

    // curriculum → convert each tags string to array
    const curriculumFormatted = formData.curriculum.map((item) => ({
      title: item.title,
      tags: item.tags
        ? item.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [],
    }));
    fd.append("curriculum", JSON.stringify(curriculumFormatted));

    if (formData.thumbnail instanceof File) {
      fd.append("thumbnail", formData.thumbnail);
    }
    return fd;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.thumbnail) {
      setMessage({ type: "error", text: "Thumbnail is required" });
      return;
    }

    try {
      setLoading(true);
      setMessage({ type: "", text: "" });

      const fd = buildFormData();
      const { data } = await api.post("/api/createCourse", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (data.success) {
        setMessage({ type: "success", text: "✅ Course created successfully!" });
        resetForm();
        setTimeout(() => setMessage({ type: "", text: "" }), 5000);
      } else {
        setMessage({ type: "error", text: data.message || "Creation failed" });
      }
    } catch (error) {
      const backendMsg = error.response?.data?.message || "Server error";
      setMessage({ type: "error", text: backendMsg });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      slug: "",
      category: "",
      featured: false,
      title: "",
      subtitle: "",
      description: "",
      thumbnail: null,
      level: "Beginner",
      duration: "",
      students: 0,
      about: "",
      whatYouLearn: [{ title: "", caption: "" }],
      curriculum: [{ title: "", tags: "" }],
      whyEnroll: "",
    });
    if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
    setThumbnailPreview(null);
    const thumbnailInput = document.getElementById("thumbnail-input");
    if (thumbnailInput) thumbnailInput.value = "";
  };

  useEffect(() => {
    return () => {
      if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
    };
  }, [thumbnailPreview]);

  return (
    <div className="py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">✨ Create New Course</h1>
          <p className="text-gray-600">Fill in the details to add a new course</p>
        </div>

        {message.text && (
          <div
            className={`mb-6 p-4 rounded-lg shadow-md ${
              message.type === "success"
                ? "bg-green-100 border-l-4 border-green-500 text-green-700"
                : "bg-red-100 border-l-4 border-red-500 text-red-700"
            }`}
          >
            <p className="font-medium">{message.text}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 space-y-8">

            {/* Basic Information */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
                📋 Basic Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="slug"
                  placeholder="Slug (e.g. react-for-beginners)"
                  value={formData.slug}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
                  required
                />
                <input
                  name="category"
                  placeholder="Category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
                  required
                />
                <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border-2">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="w-5 h-5 text-indigo-600 rounded"
                  />
                  <span className="font-medium text-gray-700">⭐ Featured Course</span>
                </label>
              </div>
              <input
                name="title"
                placeholder="Course Title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
                required
              />
              <input
                name="subtitle"
                placeholder="Subtitle"
                value={formData.subtitle}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
                required
              />
              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
                rows="4"
                required
              />
            </div>

            {/* Thumbnail */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
                🖼️ Thumbnail
              </h2>
              <input
                id="thumbnail-input"
                type="file"
                onChange={handleThumbnail}
                accept="image/*"
                className="w-full px-4 py-2 border-2 rounded-xl cursor-pointer"
                required
              />
              {thumbnailPreview && (
                <img
                  src={thumbnailPreview}
                  alt="Thumbnail preview"
                  className="mt-3 w-32 h-32 object-cover rounded-lg shadow-md"
                />
              )}
            </div>

            {/* Course Details */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
                📊 Course Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  name="level"
                  onChange={handleChange}
                  value={formData.level}
                  className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
                <input
                  name="duration"
                  placeholder="Duration (e.g., 10 hours)"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
                  required
                />
                <input
                  name="students"
                  placeholder="Number of Students"
                  type="number"
                  min="0"
                  value={formData.students}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <textarea
                name="about"
                placeholder="About the course"
                value={formData.about}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
                rows="4"
                required
              />
            </div>

            {/* What You Learn */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
                🎯 What You Learn
              </h2>
              {formData.whatYouLearn.map((item, i) => (
                <div key={i} className="flex gap-3 items-start p-4 bg-gray-50 rounded-xl border">
                  <input
                    placeholder="Title"
                    value={item.title}
                    onChange={(e) => handleLearnChange(i, "title", e.target.value)}
                    className="flex-1 px-4 py-2 border-2 rounded-xl focus:outline-none"
                    required
                  />
                  <input
                    placeholder="Caption"
                    value={item.caption}
                    onChange={(e) => handleLearnChange(i, "caption", e.target.value)}
                    className="flex-1 px-4 py-2 border-2 rounded-xl focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => removeLearn(i)}
                    disabled={formData.whatYouLearn.length === 1}
                    className="bg-red-500 hover:bg-red-600 disabled:opacity-40 text-white px-4 py-2 rounded-lg"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addLearn}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg"
              >
                + Add Learning Point
              </button>
            </div>

            {/* Curriculum */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
                📚 Curriculum
              </h2>
              {formData.curriculum.map((item, i) => (
                <div key={i} className="p-4 bg-gray-50 rounded-xl border">
                  <input
                    placeholder="Section Title"
                    value={item.title}
                    onChange={(e) => handleCurriculumChange(i, "title", e.target.value)}
                    className="w-full px-4 py-2 border-2 rounded-xl mb-3 focus:outline-none"
                    required
                  />
                  <input
                    placeholder="Tags (comma separated e.g. HTML, CSS, JS)"
                    value={item.tags}
                    onChange={(e) => handleCurriculumChange(i, "tags", e.target.value)}
                    className="w-full px-4 py-2 border-2 rounded-xl focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeCurriculum(i)}
                    disabled={formData.curriculum.length === 1}
                    className="bg-red-500 hover:bg-red-600 disabled:opacity-40 text-white px-4 py-2 rounded-lg mt-3"
                  >
                    Remove Section
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addCurriculum}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg"
              >
                + Add Curriculum Section
              </button>
            </div>

            {/* Why Enroll */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
                💡 Why Enroll
              </h2>
              <textarea
                name="whyEnroll"
                placeholder="Why should students enroll?"
                value={formData.whyEnroll}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
                rows="3"
                required
              />
            </div>

            <div className="flex gap-4 pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-semibold py-3 px-6 rounded-xl disabled:opacity-50 transition"
              >
                {loading ? "Creating..." : "✨ Create Course"}
              </button>
              <button
                type="button"
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-xl transition"
                onClick={resetForm}
              >
                🔄 Reset Form
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CourseCreate;