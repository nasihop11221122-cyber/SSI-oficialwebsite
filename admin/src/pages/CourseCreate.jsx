


// import { useState, useEffect } from "react";
// import api from "../services/api.js";

// const CourseCreate = () => {
//   const [formData, setFormData] = useState({
//     slug: "",
//     category: "",
//     featured: false,
//     title: "",
//     subtitle: "",
//     description: "",
//     thumbnail: null,
//     level: "Beginner",
//     duration: "",
//     students: 0,
//     about: "",
//     whatYouLearn: [{ title: "", caption: "" }],
//     curriculum: [{ title: "", tags: "" }], // tags = comma-separated string in UI, sent as array
//     whyEnroll: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState({ type: "", text: "" });
//   const [thumbnailPreview, setThumbnailPreview] = useState(null);

//   const handleChange = (e) => {
//     const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
//     setFormData({ ...formData, [e.target.name]: value });
//   };

//   const handleThumbnail = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFormData({ ...formData, thumbnail: file });
//       setThumbnailPreview(URL.createObjectURL(file));
//     }
//   };

//   // ----- What You Learn -----
//   const handleLearnChange = (index, field, value) => {
//     const updated = [...formData.whatYouLearn];
//     updated[index][field] = value;
//     setFormData({ ...formData, whatYouLearn: updated });
//   };

//   const addLearn = () => {
//     setFormData({
//       ...formData,
//       whatYouLearn: [...formData.whatYouLearn, { title: "", caption: "" }],
//     });
//   };

//   const removeLearn = (index) => {
//     const updated = [...formData.whatYouLearn];
//     updated.splice(index, 1);
//     setFormData({ ...formData, whatYouLearn: updated });
//   };

//   // ----- Curriculum -----
//   const handleCurriculumChange = (index, field, value) => {
//     const updated = [...formData.curriculum];
//     updated[index][field] = value;
//     setFormData({ ...formData, curriculum: updated });
//   };

//   const addCurriculum = () => {
//     setFormData({
//       ...formData,
//       curriculum: [...formData.curriculum, { title: "", tags: "" }],
//     });
//   };

//   const removeCurriculum = (index) => {
//     const updated = [...formData.curriculum];
//     updated.splice(index, 1);
//     setFormData({ ...formData, curriculum: updated });
//   };

//   // Convert curriculum tags from comma string → array before sending
//   const buildFormData = () => {
//     const fd = new FormData();
//     fd.append("slug", formData.slug);
//     fd.append("category", formData.category);
//     fd.append("featured", formData.featured);
//     fd.append("title", formData.title);
//     fd.append("subtitle", formData.subtitle);
//     fd.append("description", formData.description);
//     fd.append("level", formData.level);
//     fd.append("duration", formData.duration);
//     fd.append("students", formData.students);
//     fd.append("about", formData.about);
//     fd.append("whyEnroll", formData.whyEnroll);

//     // whatYouLearn → JSON array
//     fd.append("whatYouLearn", JSON.stringify(formData.whatYouLearn));

//     // curriculum → convert each tags string to array
//     const curriculumFormatted = formData.curriculum.map((item) => ({
//       title: item.title,
//       tags: item.tags
//         ? item.tags.split(",").map((t) => t.trim()).filter(Boolean)
//         : [],
//     }));
//     fd.append("curriculum", JSON.stringify(curriculumFormatted));

//     if (formData.thumbnail instanceof File) {
//       fd.append("thumbnail", formData.thumbnail);
//     }
//     return fd;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.thumbnail) {
//       setMessage({ type: "error", text: "Thumbnail is required" });
//       return;
//     }

//     try {
//       setLoading(true);
//       setMessage({ type: "", text: "" });

//       const fd = buildFormData();
//       const { data } = await api.post("/api/createCourse", fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       if (data.success) {
//         setMessage({ type: "success", text: "✅ Course created successfully!" });
//         resetForm();
//         setTimeout(() => setMessage({ type: "", text: "" }), 5000);
//       } else {
//         setMessage({ type: "error", text: data.message || "Creation failed" });
//       }
//     } catch (error) {
//       const backendMsg = error.response?.data?.message || "Server error";
//       setMessage({ type: "error", text: backendMsg });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const resetForm = () => {
//     setFormData({
//       slug: "",
//       category: "",
//       featured: false,
//       title: "",
//       subtitle: "",
//       description: "",
//       thumbnail: null,
//       level: "Beginner",
//       duration: "",
//       students: 0,
//       about: "",
//       whatYouLearn: [{ title: "", caption: "" }],
//       curriculum: [{ title: "", tags: "" }],
//       whyEnroll: "",
//     });
//     if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
//     setThumbnailPreview(null);
//     const thumbnailInput = document.getElementById("thumbnail-input");
//     if (thumbnailInput) thumbnailInput.value = "";
//   };

//   useEffect(() => {
//     return () => {
//       if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
//     };
//   }, [thumbnailPreview]);

//   return (
//     <div className="py-8 px-4">
//       <div className="max-w-5xl mx-auto">
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-gray-800 mb-2">✨ Create New Course</h1>
//           <p className="text-gray-600">Fill in the details to add a new course</p>
//         </div>

//         {message.text && (
//           <div
//             className={`mb-6 p-4 rounded-lg shadow-md ${
//               message.type === "success"
//                 ? "bg-green-100 border-l-4 border-green-500 text-green-700"
//                 : "bg-red-100 border-l-4 border-red-500 text-red-700"
//             }`}
//           >
//             <p className="font-medium">{message.text}</p>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl overflow-hidden">
//           <div className="p-8 space-y-8">

//             {/* Basic Information */}
//             <div className="space-y-4">
//               <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
//                 📋 Basic Information
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <input
//                   name="slug"
//                   placeholder="Slug (e.g. react-for-beginners)"
//                   value={formData.slug}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
//                   required
//                 />
//                 <input
//                   name="category"
//                   placeholder="Category"
//                   value={formData.category}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
//                   required
//                 />
//                 <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border-2">
//                   <input
//                     type="checkbox"
//                     name="featured"
//                     checked={formData.featured}
//                     onChange={handleChange}
//                     className="w-5 h-5 text-indigo-600 rounded"
//                   />
//                   <span className="font-medium text-gray-700">⭐ Featured Course</span>
//                 </label>
//               </div>
//               <input
//                 name="title"
//                 placeholder="Course Title"
//                 value={formData.title}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
//                 required
//               />
//               <input
//                 name="subtitle"
//                 placeholder="Subtitle"
//                 value={formData.subtitle}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
//                 required
//               />
//               <textarea
//                 name="description"
//                 placeholder="Description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
//                 rows="4"
//                 required
//               />
//             </div>

//             {/* Thumbnail */}
//             <div className="space-y-4">
//               <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
//                 🖼️ Thumbnail
//               </h2>
//               <input
//                 id="thumbnail-input"
//                 type="file"
//                 onChange={handleThumbnail}
//                 accept="image/*"
//                 className="w-full px-4 py-2 border-2 rounded-xl cursor-pointer"
//                 required
//               />
//               {thumbnailPreview && (
//                 <img
//                   src={thumbnailPreview}
//                   alt="Thumbnail preview"
//                   className="mt-3 w-32 h-32 object-cover rounded-lg shadow-md"
//                 />
//               )}
//             </div>

//             {/* Course Details */}
//             <div className="space-y-4">
//               <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
//                 📊 Course Details
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <select
//                   name="level"
//                   onChange={handleChange}
//                   value={formData.level}
//                   className="w-full px-4 py-3 border-2 rounded-xl focus:outline-none"
//                 >
//                   <option>Beginner</option>
//                   <option>Intermediate</option>
//                   <option>Advanced</option>
//                 </select>
//                 <input
//                   name="duration"
//                   placeholder="Duration (e.g., 10 hours)"
//                   value={formData.duration}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
//                   required
//                 />
//                 <input
//                   name="students"
//                   placeholder="Number of Students"
//                   type="number"
//                   min="0"
//                   value={formData.students}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
//                 />
//               </div>
//               <textarea
//                 name="about"
//                 placeholder="About the course"
//                 value={formData.about}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
//                 rows="4"
//                 required
//               />
//             </div>

//             {/* What You Learn */}
//             <div className="space-y-4">
//               <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
//                 🎯 What You Learn
//               </h2>
//               {formData.whatYouLearn.map((item, i) => (
//                 <div key={i} className="flex gap-3 items-start p-4 bg-gray-50 rounded-xl border">
//                   <input
//                     placeholder="Title"
//                     value={item.title}
//                     onChange={(e) => handleLearnChange(i, "title", e.target.value)}
//                     className="flex-1 px-4 py-2 border-2 rounded-xl focus:outline-none"
//                     required
//                   />
//                   <input
//                     placeholder="Caption"
//                     value={item.caption}
//                     onChange={(e) => handleLearnChange(i, "caption", e.target.value)}
//                     className="flex-1 px-4 py-2 border-2 rounded-xl focus:outline-none"
//                     required
//                   />
//                   <button
//                     type="button"
//                     onClick={() => removeLearn(i)}
//                     disabled={formData.whatYouLearn.length === 1}
//                     className="bg-red-500 hover:bg-red-600 disabled:opacity-40 text-white px-4 py-2 rounded-lg"
//                   >
//                     Remove
//                   </button>
//                 </div>
//               ))}
//               <button
//                 type="button"
//                 onClick={addLearn}
//                 className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg"
//               >
//                 + Add Learning Point
//               </button>
//             </div>

//             {/* Curriculum */}
//             <div className="space-y-4">
//               <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
//                 📚 Curriculum
//               </h2>
//               {formData.curriculum.map((item, i) => (
//                 <div key={i} className="p-4 bg-gray-50 rounded-xl border">
//                   <input
//                     placeholder="Section Title"
//                     value={item.title}
//                     onChange={(e) => handleCurriculumChange(i, "title", e.target.value)}
//                     className="w-full px-4 py-2 border-2 rounded-xl mb-3 focus:outline-none"
//                     required
//                   />
//                   <input
//                     placeholder="Tags (comma separated e.g. HTML, CSS, JS)"
//                     value={item.tags}
//                     onChange={(e) => handleCurriculumChange(i, "tags", e.target.value)}
//                     className="w-full px-4 py-2 border-2 rounded-xl focus:outline-none"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => removeCurriculum(i)}
//                     disabled={formData.curriculum.length === 1}
//                     className="bg-red-500 hover:bg-red-600 disabled:opacity-40 text-white px-4 py-2 rounded-lg mt-3"
//                   >
//                     Remove Section
//                   </button>
//                 </div>
//               ))}
//               <button
//                 type="button"
//                 onClick={addCurriculum}
//                 className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg"
//               >
//                 + Add Curriculum Section
//               </button>
//             </div>

//             {/* Why Enroll */}
//             <div className="space-y-4">
//               <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">
//                 💡 Why Enroll
//               </h2>
//               <textarea
//                 name="whyEnroll"
//                 placeholder="Why should students enroll?"
//                 value={formData.whyEnroll}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border-2 rounded-xl focus:border-indigo-500 focus:outline-none"
//                 rows="3"
//                 required
//               />
//             </div>

//             <div className="flex gap-4 pt-6 border-t border-gray-200">
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-semibold py-3 px-6 rounded-xl disabled:opacity-50 transition"
//               >
//                 {loading ? "Creating..." : "✨ Create Course"}
//               </button>
//               <button
//                 type="button"
//                 className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-xl transition"
//                 onClick={resetForm}
//               >
//                 🔄 Reset Form
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CourseCreate;








































import { useState, useEffect } from "react";
import api from "../services/api.js";
import { Plus, X, RotateCcw, Save } from 'lucide-react';

const font = 'Instrument Sans, sans-serif';

const InputField = ({ name, value, onChange, placeholder, type = "text", required }) => (
  <input
    name={name}
    value={value}
    onChange={onChange}
    type={type}
    placeholder={placeholder}
    required={required}
    style={{
      width: '100%', padding: '8px 12px', fontSize: '13px',
      border: '1px solid #D1D1D1', borderRadius: '8px',
      color: '#454545', backgroundColor: '#FFFFFF',
      fontFamily: font, outline: 'none', boxSizing: 'border-box'
    }}
    onFocus={e => e.target.style.borderColor = '#888888'}
    onBlur={e => e.target.style.borderColor = '#D1D1D1'}
  />
);

const TextArea = ({ name, value, onChange, placeholder, rows = 3, required }) => (
  <textarea
    name={name}
    value={value}
    onChange={onChange}
    rows={rows}
    placeholder={placeholder}
    required={required}
    style={{
      width: '100%', padding: '8px 12px', fontSize: '13px',
      border: '1px solid #D1D1D1', borderRadius: '8px',
      color: '#454545', backgroundColor: '#FFFFFF',
      fontFamily: font, outline: 'none', resize: 'vertical', boxSizing: 'border-box'
    }}
    onFocus={e => e.target.style.borderColor = '#888888'}
    onBlur={e => e.target.style.borderColor = '#D1D1D1'}
  />
);

const SectionLabel = ({ children }) => (
  <p style={{
    fontSize: '11px', fontWeight: 500, color: '#888888',
    textTransform: 'uppercase', letterSpacing: '0.08em',
    marginBottom: '10px', marginTop: '0',
    paddingBottom: '8px', borderBottom: '1px solid #D1D1D1'
  }}>
    {children}
  </p>
);

const CourseCreate = () => {
  const [formData, setFormData] = useState({
    slug: "", category: "", featured: false, title: "", subtitle: "",
    description: "", thumbnail: null, level: "Beginner", duration: "",
    students: 0, about: "",
    whatYouLearn: [{ title: "", caption: "" }],
    curriculum: [{ title: "", tags: "" }],
    whyEnroll: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(null);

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

  const handleLearnChange = (index, field, value) => {
    const updated = [...formData.whatYouLearn];
    updated[index][field] = value;
    setFormData({ ...formData, whatYouLearn: updated });
  };
  const addLearn = () => setFormData({ ...formData, whatYouLearn: [...formData.whatYouLearn, { title: "", caption: "" }] });
  const removeLearn = (index) => {
    const updated = [...formData.whatYouLearn];
    updated.splice(index, 1);
    setFormData({ ...formData, whatYouLearn: updated });
  };

  const handleCurriculumChange = (index, field, value) => {
    const updated = [...formData.curriculum];
    updated[index][field] = value;
    setFormData({ ...formData, curriculum: updated });
  };
  const addCurriculum = () => setFormData({ ...formData, curriculum: [...formData.curriculum, { title: "", tags: "" }] });
  const removeCurriculum = (index) => {
    const updated = [...formData.curriculum];
    updated.splice(index, 1);
    setFormData({ ...formData, curriculum: updated });
  };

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
    fd.append("whatYouLearn", JSON.stringify(formData.whatYouLearn));
    const curriculumFormatted = formData.curriculum.map(item => ({
      title: item.title,
      tags: item.tags ? item.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
    }));
    fd.append("curriculum", JSON.stringify(curriculumFormatted));
    if (formData.thumbnail instanceof File) fd.append("thumbnail", formData.thumbnail);
    return fd;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.thumbnail) { setMessage({ type: "error", text: "Thumbnail is required" }); return; }
    try {
      setLoading(true);
      setMessage({ type: "", text: "" });
      const fd = buildFormData();
      const { data } = await api.post("/api/createCourse", fd, { headers: { "Content-Type": "multipart/form-data" } });
      if (data.success) {
        setMessage({ type: "success", text: "Course created successfully!" });
        resetForm();
        setTimeout(() => setMessage({ type: "", text: "" }), 5000);
      } else {
        setMessage({ type: "error", text: data.message || "Creation failed" });
      }
    } catch (error) {
      setMessage({ type: "error", text: error.response?.data?.message || "Server error" });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      slug: "", category: "", featured: false, title: "", subtitle: "",
      description: "", thumbnail: null, level: "Beginner", duration: "",
      students: 0, about: "", whatYouLearn: [{ title: "", caption: "" }],
      curriculum: [{ title: "", tags: "" }], whyEnroll: "",
    });
    if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
    setThumbnailPreview(null);
    const input = document.getElementById("thumbnail-input");
    if (input) input.value = "";
  };

  useEffect(() => {
    return () => { if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview); };
  }, [thumbnailPreview]);

  const btnStyle = (key, variant = 'ghost') => {
    const isHovered = hoveredBtn === key;
    if (variant === 'primary') return {
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
      padding: '10px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: 500,
      cursor: loading ? 'not-allowed' : 'pointer', fontFamily: font, transition: 'all 0.15s',
      backgroundColor: loading ? '#888888' : isHovered ? '#3D3D3D' : '#171717',
      color: '#FFFFFF', border: '1px solid #171717', opacity: loading ? 0.7 : 1, flex: 1
    };
    if (variant === 'secondary') return {
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
      padding: '10px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: 500,
      cursor: 'pointer', fontFamily: font, transition: 'all 0.15s',
      backgroundColor: isHovered ? '#F8F8FA' : '#FFFFFF',
      color: '#454545', border: isHovered ? '1px solid #888888' : '1px solid #D1D1D1', flex: 1
    };
    return {
      display: 'flex', alignItems: 'center', gap: '5px',
      padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
      cursor: 'pointer', fontFamily: font, transition: 'all 0.15s',
      backgroundColor: isHovered ? '#171717' : '#F8F8FA',
      color: isHovered ? '#FFFFFF' : '#454545',
      border: '1px solid #D1D1D1'
    };
  };

  const removeBtn = (key, disabled) => ({
    padding: '8px', borderRadius: '6px', flexShrink: 0, cursor: disabled ? 'not-allowed' : 'pointer',
    backgroundColor: !disabled && hoveredBtn === key ? '#171717' : '#F8F8FA',
    color: !disabled && hoveredBtn === key ? '#FFFFFF' : disabled ? '#D1D1D1' : '#B0B0B0',
    border: '1px solid #D1D1D1', transition: 'all 0.15s', opacity: disabled ? 0.5 : 1
  });

  return (
    <div style={{ width: '100%', backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: font }}>
      <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10 max-w-4xl">

        {/* Header */}
        <div style={{ borderBottom: '1px solid #D1D1D1', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
          <p style={{ fontSize: '12px', color: '#888888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
            Management
          </p>
          <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500, color: '#171717', letterSpacing: '-0.04em', margin: 0 }}>
            Create Course
          </h1>
          <p style={{ fontSize: '13px', color: '#6D6D6D', marginTop: '4px' }}>
            Fill in the details to publish a new course
          </p>
        </div>

        {/* Message */}
        {message.text && (
          <div style={{
            marginBottom: '1.5rem', padding: '12px 16px', borderRadius: '8px',
            fontSize: '13px', fontFamily: font,
            backgroundColor: message.type === 'success' ? '#F8F8FA' : '#F8F8FA',
            border: `1px solid ${message.type === 'success' ? '#D1D1D1' : '#D1D1D1'}`,
            color: message.type === 'success' ? '#3D3D3D' : '#4F4F4F',
            borderLeft: `3px solid ${message.type === 'success' ? '#3D3D3D' : '#888888'}`
          }}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">

            {/* Basic Info */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', borderRadius: '0.75rem', padding: '1.25rem' }}>
              <SectionLabel>Basic Information</SectionLabel>
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InputField name="slug" placeholder="Slug (e.g. react-for-beginners)" value={formData.slug} onChange={handleChange} required />
                  <InputField name="category" placeholder="Category" value={formData.category} onChange={handleChange} required />
                </div>
                <InputField name="title" placeholder="Course Title" value={formData.title} onChange={handleChange} required />
                <InputField name="subtitle" placeholder="Subtitle" value={formData.subtitle} onChange={handleChange} required />
                <TextArea name="description" placeholder="Description" value={formData.description} onChange={handleChange} rows={3} required />
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', border: '1px solid #D1D1D1', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#F8F8FA' }}>
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    style={{ width: '14px', height: '14px', accentColor: '#171717' }}
                  />
                  <span style={{ fontSize: '13px', color: '#454545' }}>Featured Course</span>
                </label>
              </div>
            </div>

            {/* Thumbnail */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', borderRadius: '0.75rem', padding: '1.25rem' }}>
              <SectionLabel>Thumbnail</SectionLabel>
              <input
                id="thumbnail-input"
                type="file"
                onChange={handleThumbnail}
                accept="image/*"
                required
                style={{ fontSize: '13px', color: '#454545', fontFamily: font, width: '100%' }}
              />
              {thumbnailPreview && (
                <img
                  src={thumbnailPreview}
                  alt="Preview"
                  style={{ marginTop: '12px', width: '80px', height: '60px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #D1D1D1' }}
                />
              )}
            </div>

            {/* Course Details */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', borderRadius: '0.75rem', padding: '1.25rem' }}>
              <SectionLabel>Course Details</SectionLabel>
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    style={{
                      width: '100%', padding: '8px 12px', fontSize: '13px',
                      border: '1px solid #D1D1D1', borderRadius: '8px',
                      color: '#454545', backgroundColor: '#FFFFFF',
                      fontFamily: font, outline: 'none', boxSizing: 'border-box'
                    }}
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                  <InputField name="duration" placeholder="Duration (e.g. 10 hours)" value={formData.duration} onChange={handleChange} required />
                </div>
                <InputField name="students" type="number" placeholder="Number of Students" value={formData.students} onChange={handleChange} />
                <TextArea name="about" placeholder="About the course" value={formData.about} onChange={handleChange} rows={3} required />
              </div>
            </div>

            {/* What You Learn */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', borderRadius: '0.75rem', padding: '1.25rem' }}>
              <SectionLabel>What You Learn</SectionLabel>
              <div className="space-y-2">
                {formData.whatYouLearn.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <InputField placeholder="Title" value={item.title} onChange={e => handleLearnChange(i, 'title', e.target.value)} required />
                    <InputField placeholder="Caption" value={item.caption} onChange={e => handleLearnChange(i, 'caption', e.target.value)} required />
                    <button
                      type="button"
                      onClick={() => removeLearn(i)}
                      disabled={formData.whatYouLearn.length === 1}
                      onMouseEnter={() => setHoveredBtn(`wyl-${i}`)}
                      onMouseLeave={() => setHoveredBtn(null)}
                      style={removeBtn(`wyl-${i}`, formData.whatYouLearn.length === 1)}
                    >
                      <X size={13} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addLearn}
                  onMouseEnter={() => setHoveredBtn('add-wyl')}
                  onMouseLeave={() => setHoveredBtn(null)}
                  style={btnStyle('add-wyl')}
                >
                  <Plus size={12} /> Add Item
                </button>
              </div>
            </div>

            {/* Curriculum */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', borderRadius: '0.75rem', padding: '1.25rem' }}>
              <SectionLabel>Curriculum</SectionLabel>
              <div className="space-y-2">
                {formData.curriculum.map((item, i) => (
                  <div key={i} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
                    <div className="space-y-2">
                      <InputField placeholder="Section Title" value={item.title} onChange={e => handleCurriculumChange(i, 'title', e.target.value)} required />
                      <InputField placeholder="Tags (comma separated e.g. HTML, CSS, JS)" value={item.tags} onChange={e => handleCurriculumChange(i, 'tags', e.target.value)} />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCurriculum(i)}
                      disabled={formData.curriculum.length === 1}
                      onMouseEnter={() => setHoveredBtn(`cur-${i}`)}
                      onMouseLeave={() => setHoveredBtn(null)}
                      style={{ ...removeBtn(`cur-${i}`, formData.curriculum.length === 1), marginTop: '8px', padding: '5px 10px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}
                    >
                      <X size={11} /> Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addCurriculum}
                  onMouseEnter={() => setHoveredBtn('add-cur')}
                  onMouseLeave={() => setHoveredBtn(null)}
                  style={btnStyle('add-cur')}
                >
                  <Plus size={12} /> Add Section
                </button>
              </div>
            </div>

            {/* Why Enroll */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', borderRadius: '0.75rem', padding: '1.25rem' }}>
              <SectionLabel>Why Enroll</SectionLabel>
              <TextArea name="whyEnroll" placeholder="Why should students enroll?" value={formData.whyEnroll} onChange={handleChange} rows={3} required />
            </div>

            {/* Submit */}
            <div style={{ display: 'flex', gap: '10px', paddingTop: '4px' }}>
              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => setHoveredBtn('submit')}
                onMouseLeave={() => setHoveredBtn(null)}
                style={btnStyle('submit', 'primary')}
              >
                <Save size={14} /> {loading ? 'Creating...' : 'Create Course'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                onMouseEnter={() => setHoveredBtn('reset')}
                onMouseLeave={() => setHoveredBtn(null)}
                style={btnStyle('reset', 'secondary')}
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
};

export default CourseCreate;