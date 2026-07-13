import React, { useEffect, useState } from "react";
import { Plus, X, Clock, Calendar, Trash2, Loader2, Pencil } from "lucide-react";

const CourseClassesManager = ({ courseId, apiBaseUrl = "http://localhost:5000/api" }) => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // 🆕 Track kar rahe hain ke form "add" mode mein hai ya "edit" mode mein
  const [editingClassId, setEditingClassId] = useState(null);

  const emptyForm = { title: "", startTime: "", endTime: "", status: "active" };
  const [formData, setFormData] = useState(emptyForm);

  // ---------------- Fetch classes ----------------
  const fetchClasses = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${apiBaseUrl}/courses/${courseId}/classes`);
      if (!res.ok) throw new Error("Failed to load classes");
      const data = await res.json();
      setClasses(Array.isArray(data) ? data : data.classes || []);
    } catch (err) {
      console.error(err);
      setError("Classes load nahi ho saki.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (courseId) fetchClasses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🆕 "Add Class" button dabane par form reset karke open karo
  const openAddForm = () => {
    setEditingClassId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  // 🆕 "Edit" button dabane par form mein existing data bhar do
  const openEditForm = (cls) => {
    const id = cls._id || cls.id;
    setEditingClassId(id);
    setFormData({
      title: cls.title || "",
      startTime: cls.startTime || "",
      endTime: cls.endTime || "",
      status: cls.status || "active",
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingClassId(null);
    setFormData(emptyForm);
  };

  // ---------------- Add / Update class ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.startTime || !formData.endTime) {
      setError("Title, start time aur end time zaroori hain.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const isEditing = Boolean(editingClassId);
      const url = isEditing
        ? `${apiBaseUrl}/courses/${courseId}/classes/${editingClassId}`
        : `${apiBaseUrl}/courses/${courseId}/classes`;

      const res = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error(isEditing ? "Failed to update class" : "Failed to add class");
      const data = await res.json();

      // Backend "classes" (poori updated list) return karta hai — usi se state refresh kar do
      if (Array.isArray(data.classes)) {
        setClasses(data.classes);
      } else if (isEditing) {
        // fallback: agar backend sirf single class return kare
        setClasses((prev) =>
          prev.map((c) => ((c._id || c.id) === editingClassId ? { ...c, ...formData } : c))
        );
      } else {
        setClasses((prev) => [...prev, data]);
      }

      closeForm();
    } catch (err) {
      console.error(err);
      setError(editingClassId ? "Class update nahi ho saki." : "Class add nahi ho saki. Dobara koshish karein.");
    } finally {
      setSaving(false);
    }
  };

  // ---------------- Delete class ----------------
  const handleDelete = async (classId) => {
    try {
      const res = await fetch(`${apiBaseUrl}/courses/${courseId}/classes/${classId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete class");
      setClasses((prev) => prev.filter((c) => (c._id || c.id) !== classId));
    } catch (err) {
      console.error(err);
      setError("Class delete nahi ho saki.");
    }
  };

  const statusStyles = {
    active: "bg-green-50 text-green-700 border-green-200",
    coming_soon: "bg-yellow-50 text-yellow-700 border-yellow-200",
  };

  const statusLabels = {
    active: "Active",
    coming_soon: "Coming Soon",
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 m-0">Classes</h3>
          <p className="text-xs text-gray-400 mt-1 m-0">
            {loading ? "Loading..." : `${classes.length} class${classes.length === 1 ? "" : "es"} running`}
          </p>
        </div>
        <button
          onClick={openAddForm}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Plus size={14} /> Add Class
        </button>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-gray-400">
          <Loader2 size={20} className="animate-spin mr-2" /> Loading classes...
        </div>
      ) : classes.length === 0 ? (
        <div className="w-full h-48 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center bg-gray-50 gap-2">
          <Calendar size={24} className="text-gray-300" />
          <p className="text-gray-400 text-sm m-0">Abhi koi class add nahi hui.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {classes.map((cls) => {
            const id = cls._id || cls.id;
            return (
              <div
                key={id}
                className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex flex-col gap-2 relative group"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-gray-800 m-0">{cls.title}</p>
                  {/* 🆕 Edit + Delete dono buttons */}
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => openEditForm(cls)}
                      className="text-gray-300 hover:text-gray-700 transition-colors"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(id)}
                      className="text-gray-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Clock size={12} />
                  {cls.startTime} - {cls.endTime}
                </div>
                <span
                  className={`self-start text-[10px] font-medium border rounded-full px-2 py-1 ${statusStyles[cls.status] || "bg-gray-100 text-gray-600 border-gray-200"
                    }`}
                >
                  {statusLabels[cls.status] || cls.status}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* ---------------- Add / Edit Class Form ---------------- */}
      {showForm && (
        <div
          className="absolute inset-0 -m-8 flex items-start justify-center pt-10 z-[60] bg-black/30 rounded-xl"
          onClick={closeForm}
        >
          <div
            className="w-full max-w-sm bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              {/* 🆕 Title mode ke hisaab se badalta hai */}
              <h4 className="text-base font-semibold text-gray-900 m-0">
                {editingClassId ? "Edit Class" : "Add Class"}
              </h4>
              <button
                onClick={closeForm}
                className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors"
              >
                <X size={14} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-5 py-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Introduction Session"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Start Time</label>
                  <input
                    type="text"
                    name="startTime"
                    value={formData.startTime}
                    onChange={handleChange}
                    placeholder="e.g. 1:00 PM"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">End Time</label>
                  <input
                    type="text"
                    name="endTime"
                    value={formData.endTime}
                    onChange={handleChange}
                    placeholder="e.g. 2:00 PM"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400"
                >
                  <option value="active">Active</option>
                  <option value="coming_soon">Coming Soon</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-4 py-2 text-sm text-gray-500 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-60"
                >
                  {saving && <Loader2 size={14} className="animate-spin" />}
                  {/* 🆕 Button text mode ke hisaab se */}
                  {saving ? "Saving..." : editingClassId ? "Update Class" : "Save Class"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseClassesManager;