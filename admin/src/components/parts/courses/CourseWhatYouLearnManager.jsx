// import React, { useCallback, useEffect, useState } from "react";
// import {
//   AlertCircle,
//   CheckCircle,
//   Edit3,
//   Loader2,
//   Plus,
//   RefreshCw,
//   Save,
//   Trash2,
//   X,
// } from "lucide-react";
// import api from "../../../services/api";

// const emptyForm = {
//   title: "",
//   caption: "",
// };

// const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") =>
//   error?.response?.data?.message || error?.response?.data?.error || error?.message || fallback;

// const getWhatYouLearn = async (courseId, signal) => {
//   const { data } = await api.get(`/api/courses/${courseId}/what-you-learn`, { signal });
//   return data.whatYouLearn || [];
// };

// const createWhatYouLearn = async ({ courseId, title, caption }) => {
//   const { data } = await api.post("/api/courses/what-you-learn", {
//     courseId,
//     title,
//     caption,
//   });

//   return data;
// };

// const updateWhatYouLearn = async ({ courseId, itemId, title, caption }) => {
//   const { data } = await api.put(`/api/courses/what-you-learn/${itemId}`, {
//     courseId,
//     title,
//     caption,
//   });

//   return data;
// };

// const deleteWhatYouLearn = async ({ courseId, itemId }) => {
//   const { data } = await api.delete(`/api/courses/what-you-learn/${itemId}`, {
//     data: { courseId },
//   });

//   return data;
// };

// const CourseWhatYouLearnManager = ({ courseId }) => {
//   const [items, setItems] = useState([]);
//   const [form, setForm] = useState(emptyForm);
//   const [editingItem, setEditingItem] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [deletingId, setDeletingId] = useState("");
//   const [error, setError] = useState("");

//   const isEditing = Boolean(editingItem?._id);
//   const canSave = form.title.trim().length > 0 && !saving;

//   const fetchItems = useCallback(
//     async (signal) => {
//       if (!courseId) return;

//       setLoading(true);
//       setError("");

//       try {
//         const nextItems = await getWhatYouLearn(courseId, signal);
//         setItems(nextItems);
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
//     fetchItems(controller.signal);
//     return () => controller.abort();
//   }, [fetchItems]);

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
//       caption: item.caption || "",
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
//         await updateWhatYouLearn({
//           courseId,
//           itemId: editingItem._id,
//           title: form.title,
//           caption: form.caption,
//         });
//       } else {
//         await createWhatYouLearn({
//           courseId,
//           title: form.title,
//           caption: form.caption,
//         });
//       }

//       closeModal(true);
//       await fetchItems();
//     } catch (err) {
//       setError(getErrorMessage(err, "Learning outcome save failed."));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (itemId) => {
//     if (!itemId || deletingId) return;

//     setDeletingId(itemId);
//     setError("");

//     try {
//       await deleteWhatYouLearn({ courseId, itemId });
//       await fetchItems();
//     } catch (err) {
//       setError(getErrorMessage(err, "Learning outcome delete failed."));
//     } finally {
//       setDeletingId("");
//     }
//   };

//   return (
//     <div className="space-y-5 animate-in fade-in duration-300">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h3 className="text-lg font-semibold text-gray-900 mb-1">What You Will Learn</h3>
//           <p className="text-sm text-gray-500 m-0">
//             Add clear outcomes students will get from this course.
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={() => fetchItems()}
//             disabled={loading || saving}
//             className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-50 transition-colors"
//             title="Refresh learning outcomes"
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
//             <p className="text-sm m-0">Loading learning outcomes...</p>
//           </div>
//         ) : items.length === 0 ? (
//           <div className="h-56 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center bg-gray-50 text-center px-4">
//             <CheckCircle size={34} className="text-gray-300 mb-3" />
//             <p className="text-sm font-medium text-gray-600 m-0">No learning outcomes yet</p>
//             <p className="text-xs text-gray-400 mt-1 m-0">Create the first outcome for this course.</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
//             {items.map((item, index) => (
//               <div
//                 key={item._id}
//                 className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-gray-300 transition-colors"
//               >
//                 <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 flex-shrink-0">
//                   <CheckCircle size={18} />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider m-0 mb-1">
//                     Outcome {String(index + 1).padStart(2, "0")}
//                   </p>
//                   <h4 className="text-sm font-semibold text-gray-900 m-0 leading-6">
//                     {item.title}
//                   </h4>
//                   {item.caption && (
//                     <p className="text-sm text-gray-500 leading-relaxed mt-1 m-0">
//                       {item.caption}
//                     </p>
//                   )}
//                 </div>

//                 <div className="flex items-center gap-1 flex-shrink-0">
//                   <button
//                     type="button"
//                     onClick={() => openEditModal(item)}
//                     className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
//                     title="Edit outcome"
//                   >
//                     <Edit3 size={15} />
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => handleDelete(item._id)}
//                     disabled={deletingId === item._id}
//                     className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors"
//                     title="Delete outcome"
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
//                   {isEditing ? "Update Outcome" : "Create Outcome"}
//                 </h4>
//                 <p className="text-xs text-gray-500 mt-1 m-0">
//                   Keep it short and student-focused.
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
//                   onChange={(event) =>
//                     setForm((current) => ({ ...current, title: event.target.value }))
//                   }
//                   placeholder="Example: Build responsive React layouts"
//                   className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
//                 />
//               </label>

//               <label className="block">
//                 <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
//                   Caption
//                 </span>
//                 <textarea
//                   value={form.caption}
//                   onChange={(event) =>
//                     setForm((current) => ({ ...current, caption: event.target.value }))
//                   }
//                   rows={4}
//                   placeholder="Add a short detail for this outcome"
//                   className="w-full resize-none rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
//                 />
//               </label>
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

// export default CourseWhatYouLearnManager;













































import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle,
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
  caption: "",
};

const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") =>
  error?.response?.data?.message || error?.response?.data?.error || error?.message || fallback;

const getWhatYouLearn = async (courseId, signal) => {
  const { data } = await api.get(`/api/courses/${courseId}/what-you-learn`, { signal });
  return data.whatYouLearn || [];
};

const createWhatYouLearn = async ({ courseId, title, caption }) => {
  const { data } = await api.post("/api/courses/what-you-learn", {
    courseId,
    title: title.trim(),
    caption: caption.trim(),
  });

  return data;
};

const updateWhatYouLearn = async ({ courseId, itemId, title, caption }) => {
  const { data } = await api.put(`/api/courses/what-you-learn/${itemId}`, {
    courseId,
    title: title.trim(),
    caption: caption.trim(),
  });

  return data;
};

const deleteWhatYouLearn = async ({ courseId, itemId }) => {
  console.log("The delete is activated")
  const { data } = await api.delete(`/api/courses/what-you-learn/${itemId}`, {
    data: { courseId },
  });

  return data;
};

const CourseWhatYouLearnManager = ({ courseId }) => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");

  const isEditing = Boolean(editingItem?._id);
  const canSave = form.title.trim().length > 0 && !saving;

  const fetchItems = useCallback(
    async (signal) => {
      if (!courseId) return;

      setLoading(true);
      setError("");

      try {
        const nextItems = await getWhatYouLearn(courseId, signal);
        setItems(nextItems);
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
    fetchItems(controller.signal);
    return () => controller.abort();
  }, [fetchItems]);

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
      caption: item.caption || "",
    });
    setError("");
    setIsModalOpen(true);
  };

  const closeModal = ({ force = false } = {}) => {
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
        await updateWhatYouLearn({
          courseId,
          itemId: editingItem._id,
          title: form.title,
          caption: form.caption,
        });
      } else {
        await createWhatYouLearn({
          courseId,
          title: form.title,
          caption: form.caption,
        });
      }

      closeModal({ force: true });
      await fetchItems();
    } catch (err) {
      setError(getErrorMessage(err, "Learning outcome save failed."));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (itemId) => {
    console.log(itemId, "The delete item id")
    if (!itemId || deletingId) return;

    setDeletingId(itemId);
    setError("");

    try {
      await deleteWhatYouLearn({ courseId, itemId });
      await fetchItems();
    } catch (err) {
      setError(getErrorMessage(err, "Learning outcome delete failed."));
    } finally {
      setDeletingId("");
    }
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">What You Will Learn</h3>
          <p className="text-sm text-gray-500 m-0">
            Add clear outcomes students will get from this course.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchItems()}
            disabled={loading || saving}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-50 transition-colors"
            title="Refresh learning outcomes"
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
            <p className="text-sm m-0">Loading learning outcomes...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="h-56 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center bg-gray-50 text-center px-4">
            <CheckCircle size={34} className="text-gray-300 mb-3" />
            <p className="text-sm font-medium text-gray-600 m-0">No learning outcomes yet</p>
            <p className="text-xs text-gray-400 mt-1 m-0">Create the first outcome for this course.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {items.map((item, index) => (
              <div
                key={item._id}
                className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:border-gray-300 transition-colors"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 flex-shrink-0">
                  <CheckCircle size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider m-0 mb-1">
                    Outcome {String(index + 1).padStart(2, "0")}
                  </p>
                  <h4 className="text-sm font-semibold text-gray-900 m-0 leading-6">
                    {item.title}
                  </h4>
                  {item.caption && (
                    <p className="text-sm text-gray-500 leading-relaxed mt-1 m-0">
                      {item.caption}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                    title="Edit outcome"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => { console.log("The delete button is clicked", item); handleDelete(item._id) }}
                    disabled={deletingId === item._id}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors"
                    title="Delete outcome"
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
          onClick={() => closeModal()}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-gray-100">
              <div>
                <h4 className="text-base font-semibold text-gray-900 m-0">
                  {isEditing ? "Update Outcome" : "Create Outcome"}
                </h4>
                <p className="text-xs text-gray-500 mt-1 m-0">
                  Keep it short and student-focused.
                </p>
              </div>
              <button
                type="button"
                onClick={() => closeModal()}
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
                  onChange={(event) =>
                    setForm((current) => ({ ...current, title: event.target.value }))
                  }
                  placeholder="Example: Build responsive React layouts"
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                  Caption
                </span>
                <textarea
                  value={form.caption}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, caption: event.target.value }))
                  }
                  rows={4}
                  placeholder="Add a short detail for this outcome"
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                />
              </label>
            </div>

            <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-gray-100 bg-gray-50">
              <button
                type="button"
                onClick={() => closeModal()}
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

export default CourseWhatYouLearnManager;
