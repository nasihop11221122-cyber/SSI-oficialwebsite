import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Calendar,
  Clock,
  Edit3,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  X,
} from "lucide-react";
import api from "../../../services/api";

const emptyForm = {
  title: "",
  startTime: "",
  endTime: "",
  status: "active",
  comingSoonDate: "",
};

const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") =>
  error?.response?.data?.message || error?.response?.data?.error || error?.message || fallback;

const statusStyles = {
  active: "bg-green-50 text-green-700 border-green-200",
  coming_soon: "bg-yellow-50 text-yellow-700 border-yellow-200",
};

const statusLabels = {
  active: "Active",
  coming_soon: "Coming Soon",
};

// Converts a 24-hour "HH:MM" value (from <input type="time">) into a
// human readable 12-hour string with AM/PM, e.g. "13:05" -> "1:05 PM"
const formatTime = (timeStr) => {
  if (!timeStr) return "";
  const [hStr, mStr] = timeStr.split(":");
  const hour = Number(hStr);
  const minute = Number(mStr);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return timeStr;

  const suffix = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${suffix}`;
};

const getClasses = async (courseId, signal) => {
  const { data } = await api.get(`/courses/${courseId}/classes`, { signal });
  return data.classes || [];
};

const createClass = async ({ courseId, title, startTime, endTime, status, comingSoonDate }) => {
  const { data } = await api.post("/courses/classes", {
    courseId,
    title,
    startTime,
    endTime,
    status,
    comingSoonDate,
  });

  return data;
};

const updateClassEntry = async ({
  courseId,
  classId,
  title,
  startTime,
  endTime,
  status,
  comingSoonDate,
}) => {
  const { data } = await api.put(`/courses/classes/${classId}`, {
    courseId,
    title,
    startTime,
    endTime,
    status,
    comingSoonDate,
  });

  return data;
};

const deleteClassEntry = async ({ courseId, classId }) => {
  const { data } = await api.delete(`/courses/classes/${classId}`, {
    data: { courseId },
  });

  return data;
};

const CourseClassesManager = ({ courseId }) => {
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");

  const isEditing = Boolean(editingItem?._id);
  const canSave =
    form.title.trim().length > 0 &&
    form.startTime.trim().length > 0 &&
    form.endTime.trim().length > 0 &&
    (form.status !== "coming_soon" || (form.comingSoonDate || "").trim().length > 0) &&
    !saving;

  const fetchClasses = useCallback(
    async (signal) => {
      if (!courseId) return;

      setLoading(true);
      setError("");

      try {
        const nextClasses = await getClasses(courseId, signal);
        setClasses(nextClasses);
      } catch (err) {
        if (err.name !== "CanceledError" && err.name !== "AbortError") {
          setError(getErrorMessage(err));
        }
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [courseId]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchClasses(controller.signal);
    return () => controller.abort();
  }, [fetchClasses]);

  const openCreateModal = () => {
    setEditingItem(null);
    setForm(emptyForm);
    setError("");
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setForm({
      title: item.title || "",
      startTime: item.startTime || "",
      endTime: item.endTime || "",
      status: item.status || "active",
      comingSoonDate: item.comingSoonDate ? item.comingSoonDate.slice(0, 10) : "",
    });
    setError("");
    setIsModalOpen(true);
  };

  const closeModal = (force = false) => {
    if (saving && !force) return;
    setIsModalOpen(false);
    setEditingItem(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSave) return;

    setSaving(true);
    setError("");

    try {
      if (isEditing) {
        await updateClassEntry({
          courseId,
          classId: editingItem._id,
          title: form.title,
          startTime: form.startTime,
          endTime: form.endTime,
          status: form.status,
          comingSoonDate: form.status === "coming_soon" ? form.comingSoonDate : "",
        });
      } else {
        await createClass({
          courseId,
          title: form.title,
          startTime: form.startTime,
          endTime: form.endTime,
          status: form.status,
          comingSoonDate: form.status === "coming_soon" ? form.comingSoonDate : "",
        });
      }

      closeModal(true);
      await fetchClasses();
    } catch (err) {
      setError(getErrorMessage(err, "Class save failed."));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (classId) => {
    if (!classId || deletingId) return;

    setDeletingId(classId);
    setError("");

    try {
      await deleteClassEntry({ courseId, classId });
      await fetchClasses();
    } catch (err) {
      setError(getErrorMessage(err, "Class delete failed."));
    } finally {
      setDeletingId("");
    }
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Classes</h3>
          <p className="text-sm text-gray-500 m-0">
            {loading ? "Loading..." : `${classes.length} class${classes.length === 1 ? "" : "es"} running`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchClasses()}
            disabled={loading || saving}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-50 transition-colors"
            title="Refresh classes"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
          >
            <Plus size={15} /> Add Class
          </button>
        </div>
      </div>

      {error && !isModalOpen && (
        <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
          <p className="m-0">{error}</p>
        </div>
      )}

      <div className="min-h-64 rounded-xl border border-gray-200 bg-white p-4">
        {loading ? (
          <div className="h-56 flex flex-col items-center justify-center text-gray-400">
            <Loader2 size={28} className="animate-spin mb-3" />
            <p className="text-sm m-0">Loading classes...</p>
          </div>
        ) : classes.length === 0 ? (
          <div className="h-56 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center bg-gray-50 text-center px-4">
            <Calendar size={34} className="text-gray-300 mb-3" />
            <p className="text-sm font-medium text-gray-600 m-0">No classes added yet</p>
            <p className="text-xs text-gray-400 mt-1 m-0">Add the first class schedule for this course.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {classes.map((item) => (
              <div
                key={item._id}
                className="group flex flex-col gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-gray-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-gray-900 m-0 leading-6">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                      title="Edit class"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      disabled={deletingId === item._id}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors"
                      title="Delete class"
                    >
                      {deletingId === item._id ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Trash2 size={14} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Clock size={12} />
                  {formatTime(item.startTime)} - {formatTime(item.endTime)}
                </div>

                <span
                  className={`self-start text-[10px] font-medium border rounded-full px-2 py-1 ${
                    statusStyles[item.status] || "bg-gray-100 text-gray-600 border-gray-200"
                  }`}
                >
                  {statusLabels[item.status] || item.status}
                </span>

                {item.status === "coming_soon" && item.comingSoonDate && (
                  <span className="text-[10px] text-gray-400">
                    Starts: {item.comingSoonDate.slice(0, 10)}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
          onClick={closeModal}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-gray-100">
              <div>
                <h4 className="text-base font-semibold text-gray-900 m-0">
                  {isEditing ? "Update Class" : "Add Class"}
                </h4>
                <p className="text-xs text-gray-500 mt-1 m-0">
                  Set the class timing and status.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 disabled:opacity-50 transition-colors"
              >
                <X size={17} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
                  <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                  <p className="m-0">{error}</p>
                </div>
              )}

              <label className="block">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                  Title
                </span>
                <input
                  value={form.title}
                  onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                  placeholder="Example: Introduction Session"
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    Start Time
                  </span>
                  <input
                    type="time"
                    value={form.startTime}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, startTime: event.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  />
                  {form.startTime && (
                    <span className="block mt-1 text-[11px] text-gray-400">
                      {formatTime(form.startTime)}
                    </span>
                  )}
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    End Time
                  </span>
                  <input
                    type="time"
                    value={form.endTime}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, endTime: event.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  />
                  {form.endTime && (
                    <span className="block mt-1 text-[11px] text-gray-400">
                      {formatTime(form.endTime)}
                    </span>
                  )}
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                  Status
                </span>
                <select
                  value={form.status}
                  onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))}
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 bg-white outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                >
                  <option value="active">Active</option>
                  <option value="coming_soon">Coming Soon</option>
                </select>
              </label>

              {form.status === "coming_soon" && (
                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    Coming Soon Date
                  </span>
                  <input
                    type="date"
                    value={form.comingSoonDate || ""}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, comingSoonDate: event.target.value }))
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  />
                </label>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-gray-100 bg-gray-50">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 disabled:opacity-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!canSave}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
              >
                {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
                {isEditing ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default CourseClassesManager;