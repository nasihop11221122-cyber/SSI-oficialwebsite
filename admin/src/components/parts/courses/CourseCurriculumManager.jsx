// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import {
//   AlertCircle,
//   Edit3,
//   GripVertical,
//   List,
//   Loader2,
//   Plus,
//   RefreshCw,
//   Save,
//   Tag,
//   Trash2,
//   X,
// } from "lucide-react";
// import api from "../../../services/api";

// const emptyForm = {
//   title: "",
//   tags: "",
// };

// const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") =>
//   error?.response?.data?.message || error?.response?.data?.error || error?.message || fallback;

// const normalizeTags = (tags) => {
//   if (Array.isArray(tags)) {
//     return tags.map((tag) => String(tag).trim()).filter(Boolean);
//   }

//   return String(tags || "")
//     .split(",")
//     .map((tag) => tag.trim())
//     .filter(Boolean);
// };

// const getCurriculum = async (courseId, signal) => {
//   const { data } = await api.get(`/api/courses/${courseId}/curriculum`, { signal });
//   return data.curriculum || [];
// };

// const createCurriculum = async ({ courseId, title, tags }) => {
//   const { data } = await api.post("/api/courses/curriculum", {
//     courseId,
//     title,
//     tags: normalizeTags(tags),
//   });

//   return data;
// };

// const updateCurriculum = async ({ courseId, curriculumId, title, tags }) => {
//   const { data } = await api.put(`/api/courses/curriculum/${curriculumId}`, {
//     courseId,
//     title,
//     tags: normalizeTags(tags),
//   });

//   return data;
// };

// const deleteCurriculum = async ({ courseId, curriculumId }) => {
//   const { data } = await api.delete(`/api/courses/curriculum/${curriculumId}`, {
//     data: { courseId },
//   });

//   return data;
// };

// const CourseCurriculumManager = ({ courseId }) => {
//   const [curriculum, setCurriculum] = useState([]);
//   const [form, setForm] = useState(emptyForm);
//   const [editingItem, setEditingItem] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [deletingId, setDeletingId] = useState("");
//   const [error, setError] = useState("");

//   const isEditing = Boolean(editingItem?._id);
//   const canSave = form.title.trim().length > 0 && !saving;

//   const formattedTags = useMemo(() => normalizeTags(form.tags), [form.tags]);

//   const fetchCurriculum = useCallback(
//     async (signal) => {
//       if (!courseId) return;

//       setLoading(true);
//       setError("");

//       try {
//         const nextCurriculum = await getCurriculum(courseId, signal);
//         setCurriculum(nextCurriculum);
//       } catch (err) {
//         if (err.name !== "CanceledError" && err.name !== "AbortError") {
//           setError(getErrorMessage(err));
//         }
//       } finally {
//         if (!signal?.aborted) setLoading(false);
//       }
//     },
//     [courseId]
//   );

//   useEffect(() => {
//     const controller = new AbortController();
//     fetchCurriculum(controller.signal);
//     return () => controller.abort();
//   }, [fetchCurriculum]);

//   const openCreateModal = () => {
//     setEditingItem(null);
//     setForm(emptyForm);
//     setError("");
//     setIsModalOpen(true);
//   };

//   const openEditModal = (item) => {
//     setEditingItem(item);
//     setForm({
//       title: item.title || "",
//       tags: normalizeTags(item.tags).join(", "),
//     });
//     setError("");
//     setIsModalOpen(true);
//   };

//   const closeModal = (force = false) => {
//     if (saving && !force) return;
//     setIsModalOpen(false);
//     setEditingItem(null);
//     setForm(emptyForm);
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!canSave) return;

//     setSaving(true);
//     setError("");

//     try {
//       if (isEditing) {
//         await updateCurriculum({
//           courseId,
//           curriculumId: editingItem._id,
//           title: form.title,
//           tags: form.tags,
//         });
//       } else {
//         await createCurriculum({
//           courseId,
//           title: form.title,
//           tags: form.tags,
//         });
//       }

//       closeModal(true);
//       await fetchCurriculum();
//     } catch (err) {
//       setError(getErrorMessage(err, "Curriculum save failed."));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (curriculumId) => {
//     if (!curriculumId || deletingId) return;

//     setDeletingId(curriculumId);
//     setError("");

//     try {
//       await deleteCurriculum({ courseId, curriculumId });
//       await fetchCurriculum();
//     } catch (err) {
//       setError(getErrorMessage(err, "Curriculum delete failed."));
//     } finally {
//       setDeletingId("");
//     }
//   };

//   return (
//     <div className="space-y-5 animate-in fade-in duration-300">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h3 className="text-lg font-semibold text-gray-900 mb-1">Course Curriculum</h3>
//           <p className="text-sm text-gray-500 m-0">
//             Add lessons in the order you want them to appear.
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={() => fetchCurriculum()}
//             disabled={loading || saving}
//             className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-50 transition-colors"
//             title="Refresh curriculum"
//           >
//             <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
//           </button>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             disabled={saving}
//             className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
//           >
//             <Plus size={15} /> Create
//           </button>
//         </div>
//       </div>

//       {error && !isModalOpen && (
//         <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
//           <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
//           <p className="m-0">{error}</p>
//         </div>
//       )}

//       <div className="min-h-64 rounded-xl border border-gray-200 bg-white p-4">
//         {loading ? (
//           <div className="h-56 flex flex-col items-center justify-center text-gray-400">
//             <Loader2 size={28} className="animate-spin mb-3" />
//             <p className="text-sm m-0">Loading curriculum...</p>
//           </div>
//         ) : curriculum.length === 0 ? (
//           <div className="h-56 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center bg-gray-50 text-center px-4">
//             <List size={34} className="text-gray-300 mb-3" />
//             <p className="text-sm font-medium text-gray-600 m-0">No curriculum added yet</p>
//             <p className="text-xs text-gray-400 mt-1 m-0">Create the first lesson block for this course.</p>
//           </div>
//         ) : (
//           <div className="space-y-3">
//             {curriculum.map((item, index) => (
//               <div
//                 key={item._id}
//                 className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-gray-300 transition-colors"
//               >
//                 <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-700 flex-shrink-0">
//                   {String(index + 1).padStart(2, "0")}
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <div className="flex items-start gap-2">
//                     <GripVertical size={16} className="text-gray-300 mt-1 flex-shrink-0" />
//                     <div className="min-w-0">
//                       <h4 className="text-sm font-semibold text-gray-900 m-0 leading-6">
//                         {item.title}
//                       </h4>
//                       {normalizeTags(item.tags).length > 0 && (
//                         <div className="flex flex-wrap gap-2 mt-2">
//                           {normalizeTags(item.tags).map((tag) => (
//                             <span
//                               key={`${item._id}-${tag}`}
//                               className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-full px-2.5 py-1"
//                             >
//                               <Tag size={11} /> {tag}
//                             </span>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-1 flex-shrink-0">
//                   <button
//                     type="button"
//                     onClick={() => openEditModal(item)}
//                     className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
//                     title="Edit curriculum"
//                   >
//                     <Edit3 size={15} />
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => handleDelete(item._id)}
//                     disabled={deletingId === item._id}
//                     className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors"
//                     title="Delete curriculum"
//                   >
//                     {deletingId === item._id ? (
//                       <Loader2 size={15} className="animate-spin" />
//                     ) : (
//                       <Trash2 size={15} />
//                     )}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {isModalOpen && (
//         <div
//           className="fixed inset-0 z-[60] flex items-center justify-center p-4"
//           style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
//           onClick={closeModal}
//         >
//           <form
//             onSubmit={handleSubmit}
//             className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-2xl overflow-hidden"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-gray-100">
//               <div>
//                 <h4 className="text-base font-semibold text-gray-900 m-0">
//                   {isEditing ? "Update Curriculum" : "Create Curriculum"}
//                 </h4>
//                 <p className="text-xs text-gray-500 mt-1 m-0">
//                   Tags can be separated with commas.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 disabled={saving}
//                 className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 disabled:opacity-50 transition-colors"
//               >
//                 <X size={17} />
//               </button>
//             </div>

//             <div className="p-5 space-y-4">
//               {error && (
//                 <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
//                   <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
//                   <p className="m-0">{error}</p>
//                 </div>
//               )}

//               <label className="block">
//                 <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
//                   Title
//                 </span>
//                 <input
//                   value={form.title}
//                   onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
//                   placeholder="Example: Introduction to React"
//                   className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
//                 />
//               </label>

//               <label className="block">
//                 <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
//                   Tags
//                 </span>
//                 <input
//                   value={form.tags}
//                   onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))}
//                   placeholder="Video, Quiz, Assignment"
//                   className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
//                 />
//               </label>

//               {formattedTags.length > 0 && (
//                 <div className="flex flex-wrap gap-2">
//                   {formattedTags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 bg-blue-50 rounded-full px-2.5 py-1 border border-blue-100"
//                     >
//                       <Tag size={11} /> {tag}
//                     </span>
//                   ))}
//                 </div>
//               )}
//             </div>

//             <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-gray-100 bg-gray-50">
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 disabled={saving}
//                 className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 disabled:opacity-50 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={!canSave}
//                 className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
//               >
//                 {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
//                 {isEditing ? "Update" : "Create"}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CourseCurriculumManager;























import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Edit3,
  GripVertical,
  List,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import api from "../../../services/api";

const emptyForm = {
  title: "",
  tagInput: "",
  tags: [],
};

const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") =>
  error?.response?.data?.message || error?.response?.data?.error || error?.message || fallback;

const normalizeTags = (tags) => {
  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean);
  }

  return String(tags || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
};

const getCurriculum = async (courseId, signal) => {
  const { data } = await api.get(`/api/courses/${courseId}/curriculum`, { signal });
  return data.curriculum || [];
};

const createCurriculum = async ({ courseId, title, tags }) => {
  const { data } = await api.post("/api/courses/curriculum", {
    courseId,
    title,
    tags: normalizeTags(tags),
  });

  return data;
};

const updateCurriculum = async ({ courseId, curriculumId, title, tags }) => {
  const { data } = await api.put(`/api/courses/curriculum/${curriculumId}`, {
    courseId,
    title,
    tags: normalizeTags(tags),
  });

  return data;
};

const deleteCurriculum = async ({ courseId, curriculumId }) => {
  const { data } = await api.delete(`/api/courses/curriculum/${curriculumId}`, {
    data: { courseId },
  });

  return data;
};

const CourseCurriculumManager = ({ courseId }) => {
  const [curriculum, setCurriculum] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");

  const isEditing = Boolean(editingItem?._id);
  const canSave = form.title.trim().length > 0 && !saving;

  const formattedTags = useMemo(() => normalizeTags(form.tags), [form.tags]);

  const fetchCurriculum = useCallback(
    async (signal) => {
      if (!courseId) return;

      setLoading(true);
      setError("");

      try {
        const nextCurriculum = await getCurriculum(courseId, signal);
        setCurriculum(nextCurriculum);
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
    fetchCurriculum(controller.signal);
    return () => controller.abort();
  }, [fetchCurriculum]);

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
      tagInput: "",
      tags: normalizeTags(item.tags),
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

    const tagsToSave = normalizeTags([...form.tags, form.tagInput]);

    try {
      if (isEditing) {
        await updateCurriculum({
          courseId,
          curriculumId: editingItem._id,
          title: form.title,
          tags: tagsToSave,
        });
      } else {
        await createCurriculum({
          courseId,
          title: form.title,
          tags: tagsToSave,
        });
      }

      closeModal(true);
      await fetchCurriculum();
    } catch (err) {
      setError(getErrorMessage(err, "Curriculum save failed."));
    } finally {
      setSaving(false);
    }
  };

  const handleAddTag = () => {
    const nextTag = form.tagInput.trim();
    if (!nextTag) return;

    setForm((current) => ({
      ...current,
      tagInput: "",
      tags: current.tags.includes(nextTag) ? current.tags : [...current.tags, nextTag],
    }));
  };

  const handleTagKeyDown = (event) => {
    if (event.key !== "Enter") return;

    event.preventDefault();
    handleAddTag();
  };

  const handleRemoveTag = (tagToRemove) => {
    setForm((current) => ({
      ...current,
      tags: current.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleDelete = async (curriculumId) => {
    if (!curriculumId || deletingId) return;

    setDeletingId(curriculumId);
    setError("");

    try {
      await deleteCurriculum({ courseId, curriculumId });
      await fetchCurriculum();
    } catch (err) {
      setError(getErrorMessage(err, "Curriculum delete failed."));
    } finally {
      setDeletingId("");
    }
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Course Curriculum</h3>
          <p className="text-sm text-gray-500 m-0">
            Add lessons in the order you want them to appear.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchCurriculum()}
            disabled={loading || saving}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-50 transition-colors"
            title="Refresh curriculum"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
          >
            <Plus size={15} /> Create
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
            <p className="text-sm m-0">Loading curriculum...</p>
          </div>
        ) : curriculum.length === 0 ? (
          <div className="h-56 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center bg-gray-50 text-center px-4">
            <List size={34} className="text-gray-300 mb-3" />
            <p className="text-sm font-medium text-gray-600 m-0">No curriculum added yet</p>
            <p className="text-xs text-gray-400 mt-1 m-0">Create the first lesson block for this course.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {curriculum.map((item, index) => (
              <div
                key={item._id}
                className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-gray-300 transition-colors"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-700 flex-shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-2">
                    <GripVertical size={16} className="text-gray-300 mt-1 flex-shrink-0" />
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 m-0 leading-6">
                        {item.title}
                      </h4>
                      {normalizeTags(item.tags).length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {normalizeTags(item.tags).map((tag) => (
                            <span
                              key={`${item._id}-${tag}`}
                              className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-full px-2.5 py-1"
                            >
                              <Tag size={11} /> {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                    title="Edit curriculum"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                    disabled={deletingId === item._id}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors"
                    title="Delete curriculum"
                  >
                    {deletingId === item._id ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Trash2 size={15} />
                    )}
                  </button>
                </div>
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
                  {isEditing ? "Update Curriculum" : "Create Curriculum"}
                </h4>
                <p className="text-xs text-gray-500 mt-1 m-0">
                  Add tags one by one.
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
                  placeholder="Example: Introduction to React"
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                  Tags
                </span>
                <div className="flex gap-2">
                  <input
                    value={form.tagInput}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, tagInput: event.target.value }))
                    }
                    onKeyDown={handleTagKeyDown}
                    placeholder="Example: Video"
                    className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-900 text-white hover:bg-gray-700 transition-colors"
                    title="Add tag"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </label>

              {formattedTags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formattedTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 bg-blue-50 rounded-full px-2.5 py-1 border border-blue-100"
                    >
                      <Tag size={11} /> {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="ml-1 text-blue-400 hover:text-blue-800 transition-colors"
                        title="Remove tag"
                      >
                        <X size={11} />
                      </button>
                    </span>
                  ))}
                </div>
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
                {isEditing ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default CourseCurriculumManager;
