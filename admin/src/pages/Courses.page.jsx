import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCourse, setEditingCourse] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);

  const fetchAllCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/getCourses`);
      setCourses(res.data?.data ?? []);
    } catch (err) {
      console.error(err);
      alert("Error fetching courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllCourses();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    try {
      await axios.delete(`${API_URL}/deleteCourse/${id}`);
      alert("Deleted!");
      fetchAllCourses();
    } catch (err) {
      alert("Delete failed: " + (err.response?.data?.message || err.message));
    }
  };

  // Convert curriculum tags array → comma string for display in input
  const openEditModal = (course) => {
    setEditingCourse({
      ...course,
      // tags is stored as array in DB, convert to comma string for UI input
      curriculum: (course.curriculum || []).map((item) => ({
        ...item,
        tags: Array.isArray(item.tags) ? item.tags.join(", ") : item.tags || "",
      })),
      whatYouLearn: course.whatYouLearn || [{ title: "", caption: "" }],
      newThumbnail: null,
    });
    setShowModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setUpdateLoading(true);
      const fd = new FormData();

      // ✅ No `id` field — removed from schema
      fd.append("slug", editingCourse.slug || "");
      fd.append("category", editingCourse.category || "");
      fd.append("featured", editingCourse.featured);
      fd.append("title", editingCourse.title || "");
      fd.append("subtitle", editingCourse.subtitle || "");
      fd.append("description", editingCourse.description || "");
      fd.append("level", editingCourse.level || "Beginner");
      fd.append("duration", editingCourse.duration || "");
      fd.append("students", editingCourse.students || 0);
      fd.append("about", editingCourse.about || "");
      fd.append("whyEnroll", editingCourse.whyEnroll || "");

      fd.append("whatYouLearn", JSON.stringify(editingCourse.whatYouLearn || []));

      // Convert tags comma string → array before sending
      const curriculumFormatted = (editingCourse.curriculum || []).map((item) => ({
        title: item.title,
        tags: typeof item.tags === "string"
          ? item.tags.split(",").map((t) => t.trim()).filter(Boolean)
          : item.tags || [],
      }));
      fd.append("curriculum", JSON.stringify(curriculumFormatted));

      // Only attach new file if user selected one
      if (editingCourse.newThumbnail instanceof File) {
        fd.append("thumbnail", editingCourse.newThumbnail);
      }

      await axios.put(`${API_URL}/updateCourse/${editingCourse._id}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Updated successfully!");
      setShowModal(false);
      setEditingCourse(null);
      fetchAllCourses();
    } catch (err) {
      console.error(err);
      alert("Update failed: " + (err.response?.data?.message || err.message));
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleNestedChange = (field, index, subField, value) => {
    const updated = [...editingCourse[field]];
    updated[index][subField] = value;
    setEditingCourse({ ...editingCourse, [field]: updated });
  };

  const addNestedItem = (field, emptyItem) => {
    setEditingCourse({
      ...editingCourse,
      [field]: [...(editingCourse[field] || []), emptyItem],
    });
  };

  const removeNestedItem = (field, index) => {
    const updated = [...editingCourse[field]];
    updated.splice(index, 1);
    setEditingCourse({ ...editingCourse, [field]: updated });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
          My Courses ({courses.length})
        </h1>

        {courses.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow">
            <p className="text-gray-500 text-xl">No courses yet.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {courses.map((course) => (
              <div key={course._id} className="bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* ✅ thumbnail is now { url, publicId } — use .url */}
                <img
                  src={course.thumbnail?.url || "https://via.placeholder.com/1200x400"}
                  alt={course.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-2xl font-bold">{course.title}</h2>
                    {/* ✅ Showing slug instead of id (id was removed from schema) */}
                    <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                      {course.slug}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{course.subtitle}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">{course.category}</span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">{course.level}</span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">{course.duration}</span>
                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">{course.students} students</span>
                    {course.featured && (
                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">⭐ Featured</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(course)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg font-medium transition"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(course._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium transition"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {showModal && editingCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-start justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full my-8 p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">✏️ Edit Course</h2>
              <button
                onClick={() => { setShowModal(false); setEditingCourse(null); }}
                className="text-gray-500 hover:text-gray-800 text-3xl leading-none"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4">

              {/* Basic Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Slug"
                  value={editingCourse.slug || ""}
                  onChange={(e) => setEditingCourse({ ...editingCourse, slug: e.target.value })}
                  className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={editingCourse.category || ""}
                  onChange={(e) => setEditingCourse({ ...editingCourse, category: e.target.value })}
                  className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <input
                type="text"
                placeholder="Title"
                value={editingCourse.title || ""}
                onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                required
              />
              <input
                type="text"
                placeholder="Subtitle"
                value={editingCourse.subtitle || ""}
                onChange={(e) => setEditingCourse({ ...editingCourse, subtitle: e.target.value })}
                className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                required
              />
              <textarea
                placeholder="Description"
                value={editingCourse.description || ""}
                onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                rows="3"
                className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  value={editingCourse.level || "Beginner"}
                  onChange={(e) => setEditingCourse({ ...editingCourse, level: e.target.value })}
                  className="w-full p-3 border-2 rounded-xl focus:outline-none"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
                <input
                  type="text"
                  placeholder="Duration (e.g. 10 hours)"
                  value={editingCourse.duration || ""}
                  onChange={(e) => setEditingCourse({ ...editingCourse, duration: e.target.value })}
                  className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <input
                type="number"
                placeholder="Students"
                min="0"
                value={editingCourse.students || 0}
                onChange={(e) => setEditingCourse({ ...editingCourse, students: parseInt(e.target.value) || 0 })}
                className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
              />

              <textarea
                placeholder="About"
                value={editingCourse.about || ""}
                onChange={(e) => setEditingCourse({ ...editingCourse, about: e.target.value })}
                rows="3"
                className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                required
              />
              <textarea
                placeholder="Why Enroll"
                value={editingCourse.whyEnroll || ""}
                onChange={(e) => setEditingCourse({ ...editingCourse, whyEnroll: e.target.value })}
                rows="3"
                className="w-full p-3 border-2 rounded-xl focus:outline-none focus:border-indigo-500"
                required
              />

              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border-2">
                <input
                  type="checkbox"
                  checked={editingCourse.featured || false}
                  onChange={(e) => setEditingCourse({ ...editingCourse, featured: e.target.checked })}
                  className="w-5 h-5"
                />
                <span className="font-medium">⭐ Featured Course</span>
              </label>

              {/* Thumbnail Update */}
              <div className="p-4 bg-gray-50 rounded-xl border-2">
                <label className="block font-semibold text-gray-700 mb-2">🖼️ Thumbnail</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setEditingCourse({ ...editingCourse, newThumbnail: e.target.files[0] })}
                  className="w-full p-2 border rounded-lg"
                />
                {/* ✅ Show existing thumbnail from .url or preview of new file */}
                {(editingCourse.newThumbnail instanceof File || editingCourse.thumbnail?.url) && (
                  <img
                    src={
                      editingCourse.newThumbnail instanceof File
                        ? URL.createObjectURL(editingCourse.newThumbnail)
                        : editingCourse.thumbnail.url
                    }
                    className="mt-3 w-32 h-32 object-cover rounded-lg shadow"
                    alt="Thumbnail"
                  />
                )}
                <p className="text-xs text-gray-500 mt-1">Leave empty to keep current thumbnail</p>
              </div>

              {/* What You Learn */}
              <div className="p-4 bg-gray-50 rounded-xl border-2">
                <h3 className="font-bold text-lg text-gray-800 mb-3">🎯 What You Learn</h3>
                {editingCourse.whatYouLearn?.map((item, idx) => (
                  <div key={idx} className="flex gap-2 mb-2">
                    <input
                      placeholder="Title"
                      value={item.title}
                      onChange={(e) => handleNestedChange("whatYouLearn", idx, "title", e.target.value)}
                      className="flex-1 p-2 border-2 rounded-lg focus:outline-none"
                    />
                    <input
                      placeholder="Caption"
                      value={item.caption}
                      onChange={(e) => handleNestedChange("whatYouLearn", idx, "caption", e.target.value)}
                      className="flex-1 p-2 border-2 rounded-lg focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeNestedItem("whatYouLearn", idx)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addNestedItem("whatYouLearn", { title: "", caption: "" })}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-1 rounded-lg mt-1"
                >
                  + Add
                </button>
              </div>

              {/* Curriculum */}
              <div className="p-4 bg-gray-50 rounded-xl border-2">
                <h3 className="font-bold text-lg text-gray-800 mb-3">📚 Curriculum</h3>
                {editingCourse.curriculum?.map((item, idx) => (
                  <div key={idx} className="mb-3 p-3 bg-white border-2 rounded-xl">
                    <input
                      placeholder="Section Title"
                      value={item.title}
                      onChange={(e) => handleNestedChange("curriculum", idx, "title", e.target.value)}
                      className="w-full p-2 border-2 rounded-lg mb-2 focus:outline-none"
                    />
                    <input
                      placeholder="Tags (comma separated e.g. HTML, CSS, JS)"
                      value={item.tags}
                      onChange={(e) => handleNestedChange("curriculum", idx, "tags", e.target.value)}
                      className="w-full p-2 border-2 rounded-lg focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeNestedItem("curriculum", idx)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg mt-2"
                    >
                      Remove Section
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addNestedItem("curriculum", { title: "", tags: "" })}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-1 rounded-lg"
                >
                  + Add Section
                </button>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  disabled={updateLoading}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold disabled:opacity-50 transition"
                >
                  {updateLoading ? "Updating..." : "✅ Update Course"}
                </button>
                <button
                  type="button"
                  onClick={() => { setShowModal(false); setEditingCourse(null); }}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-3 rounded-xl font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoursesPage;