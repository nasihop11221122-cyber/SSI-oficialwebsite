
// import { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Trash2, Edit3, X, Save, Plus, Search,
//   BookOpen, Users, Clock, Star, ChevronDown
// } from 'lucide-react';
// import { useNavigate } from "react-router-dom";

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
// const font = 'Instrument Sans, sans-serif';

// const InputField = ({ name, value, onChange, placeholder, type = "text" }) => (
//   <input
//     name={name}
//     value={value}
//     onChange={onChange}
//     type={type}
//     placeholder={placeholder}
//     style={{
//       width: '100%', padding: '8px 12px', fontSize: '13px',
//       border: '1px solid #D1D1D1', borderRadius: '8px',
//       color: '#454545', backgroundColor: '#FFFFFF',
//       fontFamily: font, outline: 'none', boxSizing: 'border-box'
//     }}
//     onFocus={e => e.target.style.borderColor = '#888888'}
//     onBlur={e => e.target.style.borderColor = '#D1D1D1'}
//   />
// );

// const TextArea = ({ name, value, onChange, placeholder, rows = 3 }) => (
//   <textarea
//     name={name}
//     value={value}
//     onChange={onChange}
//     rows={rows}
//     placeholder={placeholder}
//     style={{
//       width: '100%', padding: '8px 12px', fontSize: '13px',
//       border: '1px solid #D1D1D1', borderRadius: '8px',
//       color: '#454545', backgroundColor: '#FFFFFF',
//       fontFamily: font, outline: 'none', resize: 'vertical', boxSizing: 'border-box'
//     }}
//     onFocus={e => e.target.style.borderColor = '#888888'}
//     onBlur={e => e.target.style.borderColor = '#D1D1D1'}
//   />
// );

// const SectionLabel = ({ children }) => (
//   <p style={{ fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px', marginTop: '4px' }}>
//     {children}
//   </p>
// );

// const CoursesPage = () => {

//   let navigate= useNavigate()
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editingCourse, setEditingCourse] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const [updateLoading, setUpdateLoading] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [hoveredRow, setHoveredRow] = useState(null);
//   const [hoveredBtn, setHoveredBtn] = useState(null);

//   const fetchAllCourses = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`${API_URL}/getCourses`);
//       setCourses(res.data?.data ?? []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { fetchAllCourses(); }, []);

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this course?")) return;
//     try {
//       await axios.delete(`${API_URL}/deleteCourse/${id}`);
//       fetchAllCourses();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const openEditModal = (course) => {
//     setEditingCourse({
//       ...course,
//       curriculum: (course.curriculum || []).map(item => ({
//         ...item,
//         tags: Array.isArray(item.tags) ? item.tags.join(", ") : item.tags || "",
//       })),
//       whatYouLearn: course.whatYouLearn || [{ title: "", caption: "" }],
//       newThumbnail: null,
//     });
//     setShowModal(true);
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     try {
//       setUpdateLoading(true);
//       const fd = new FormData();
//       fd.append("slug", editingCourse.slug || "");
//       fd.append("category", editingCourse.category || "");
//       fd.append("featured", editingCourse.featured);
//       fd.append("title", editingCourse.title || "");
//       fd.append("subtitle", editingCourse.subtitle || "");
//       fd.append("description", editingCourse.description || "");
//       fd.append("level", editingCourse.level || "Beginner");
//       fd.append("duration", editingCourse.duration || "");
//       fd.append("students", editingCourse.students || 0);
//       fd.append("about", editingCourse.about || "");
//       fd.append("whyEnroll", editingCourse.whyEnroll || "");
//       fd.append("whatYouLearn", JSON.stringify(editingCourse.whatYouLearn || []));
//       const curriculumFormatted = (editingCourse.curriculum || []).map(item => ({
//         title: item.title,
//         tags: typeof item.tags === "string"
//           ? item.tags.split(",").map(t => t.trim()).filter(Boolean)
//           : item.tags || [],
//       }));
//       fd.append("curriculum", JSON.stringify(curriculumFormatted));
//       if (editingCourse.newThumbnail instanceof File) {
//         fd.append("thumbnail", editingCourse.newThumbnail);
//       }
//       await axios.put(`${API_URL}/updateCourse/${editingCourse._id}`, fd, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setShowModal(false);
//       setEditingCourse(null);
//       fetchAllCourses();
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setUpdateLoading(false);
//     }
//   };

//   const handleNestedChange = (field, index, subField, value) => {
//     const updated = [...editingCourse[field]];
//     updated[index][subField] = value;
//     setEditingCourse({ ...editingCourse, [field]: updated });
//   };

//   const addNestedItem = (field, emptyItem) => {
//     setEditingCourse({ ...editingCourse, [field]: [...(editingCourse[field] || []), emptyItem] });
//   };

//   const removeNestedItem = (field, index) => {
//     const updated = [...editingCourse[field]];
//     updated.splice(index, 1);
//     setEditingCourse({ ...editingCourse, [field]: updated });
//   };

//   const filtered = courses.filter(c =>
//     c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     c.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     c.slug?.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div style={{ width: '100%', backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: font }}>
//       <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

//         {/* Header */}
//         <div
//           className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
//           style={{ borderBottom: '1px solid #D1D1D1', paddingBottom: '1.5rem' }}
//         >
//           <div>
//             <p style={{ fontSize: '12px', color: '#888888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
//               Management
//             </p>
//             <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500, color: '#171717', letterSpacing: '-0.04em', margin: 0 }}>
//               Courses
//             </h1>
//           </div>

//           <button
//             onClick={() => navigate('/courseCreate')}
//             onMouseEnter={() => setHoveredBtn('create')}
//             onMouseLeave={() => setHoveredBtn(null)}
//             style={{
//               display: 'flex', alignItems: 'center', gap: '8px',
//               padding: '10px 20px',
//               backgroundColor: hoveredBtn === 'create' ? '#171717' : '#FFFFFF',
//               color: hoveredBtn === 'create' ? '#FFFFFF' : '#454545',
//               border: hoveredBtn === 'create' ? '1px solid #171717' : '1px solid #D1D1D1',
//               borderRadius: '0.5rem', fontSize: '14px', fontWeight: 500,
//               cursor: 'pointer', transition: 'all 0.2s ease',
//               fontFamily: font, whiteSpace: 'nowrap'
//             }}>
//             <Plus size={15} /> New Course
//           </button>
//         </div>

//         {/* Search */}
//         <div className="mb-6" style={{ position: 'relative', maxWidth: '360px' }}>
//           <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0B0' }} />
//           <input
//             type="text"
//             placeholder="Search courses..."
//             value={searchQuery}
//             onChange={e => setSearchQuery(e.target.value)}
//             style={{
//               width: '100%', padding: '9px 12px 9px 36px',
//               border: '1px solid #D1D1D1', borderRadius: '0.5rem',
//               backgroundColor: '#FFFFFF', color: '#454545',
//               fontSize: '14px', outline: 'none',
//               fontFamily: font, boxSizing: 'border-box'
//             }}
//           />
//         </div>

//         {/* Count */}
//         {courses.length > 0 && (
//           <p style={{ fontSize: '13px', color: '#888888', marginBottom: '1.25rem' }}>
//             {filtered.length} of {courses.length} courses
//           </p>
//         )}

//         {/* Loading */}
//         {loading && (
//           <div style={{ textAlign: 'center', padding: '5rem 0' }}>
//             <span style={{ fontSize: '14px', color: '#888888' }}>Loading courses...</span>
//           </div>
//         )}

//         {/* Empty */}
//         {!loading && filtered.length === 0 && (
//           <div style={{
//             textAlign: 'center', padding: '5rem 2rem',
//             backgroundColor: '#FFFFFF', border: '1px dashed #D1D1D1',
//             borderRadius: '0.75rem'
//           }}>
//             <div style={{
//               width: '48px', height: '48px', borderRadius: '50%',
//               backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               margin: '0 auto 1rem'
//             }}>
//               <BookOpen size={20} style={{ color: '#B0B0B0' }} />
//             </div>
//             <p style={{ fontSize: '15px', fontWeight: 500, color: '#3D3D3D', marginBottom: '4px' }}>
//               {searchQuery ? 'No results found' : 'No courses yet'}
//             </p>
//             <p style={{ fontSize: '13px', color: '#888888' }}>
//               {searchQuery ? 'Try a different search term.' : 'Add your first course to get started.'}
//             </p>
//           </div>
//         )}

//         {/* Desktop Table */}
//         {!loading && filtered.length > 0 && (
//           <>
//             <div className="hidden md:block rounded-xl overflow-hidden" style={{ border: '1px solid #D1D1D1', backgroundColor: '#FFFFFF' }}>
//               {/* Table Header */}
//               <div className="flex items-center gap-4 px-5 py-3" style={{ borderBottom: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
//                 <div style={{ width: '56px', flexShrink: 0 }} />
//                 <div style={{ flex: 2, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Title</div>
//                 <div style={{ flex: 1, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Category</div>
//                 <div style={{ flex: 1, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Level</div>
//                 <div style={{ flex: 1, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Students</div>
//                 <div style={{ width: '120px', flexShrink: 0, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'right' }}>Actions</div>
//               </div>

//               {/* Table Rows */}
//               {filtered.map((course, idx) => (
//                 <div
//                   key={course._id}
//                   className="flex items-center gap-4 px-5 py-3"
//                   onMouseEnter={() => setHoveredRow(course._id)}
//                   onMouseLeave={() => setHoveredRow(null)}
//                   style={{
//                     borderBottom: idx < filtered.length - 1 ? '1px solid #D1D1D1' : 'none',
//                     backgroundColor: hoveredRow === course._id ? '#F8F8FA' : '#FFFFFF',
//                     transition: 'background-color 0.15s ease'
//                   }}
//                 >
//                   {/* Thumbnail */}
//                   <div style={{ width: '56px', height: '40px', flexShrink: 0, borderRadius: '6px', overflow: 'hidden', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1' }}>
//                     {course.thumbnail?.url
//                       ? <img src={course.thumbnail.url} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//                       : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//                         <BookOpen size={16} style={{ color: '#B0B0B0' }} />
//                       </div>
//                     }
//                   </div>

//                   {/* Title + slug */}
//                   <div style={{ flex: 2, minWidth: 0 }}>
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
//                       <p style={{ fontSize: '14px', fontWeight: 500, color: '#171717', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
//                         {course.title}
//                       </p>
//                       {course.featured && (
//                         <Star size={11} style={{ color: '#888888', flexShrink: 0 }} />
//                       )}
//                     </div>
//                     <p style={{ fontSize: '12px', color: '#888888', margin: '2px 0 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
//                       {course.slug}
//                     </p>
//                   </div>

//                   {/* Category */}
//                   <div style={{ flex: 1, minWidth: 0 }}>
//                     <span style={{
//                       display: 'inline-block', fontSize: '11px', color: '#4F4F4F',
//                       backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
//                       borderRadius: '4px', padding: '2px 8px',
//                       whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%'
//                     }}>
//                       {course.category || '—'}
//                     </span>
//                   </div>

//                   {/* Level */}
//                   <div style={{ flex: 1, minWidth: 0 }}>
//                     <span style={{ fontSize: '13px', color: '#6D6D6D' }}>{course.level || '—'}</span>
//                   </div>

//                   {/* Students */}
//                   <div style={{ flex: 1, minWidth: 0 }}>
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
//                       <Users size={12} style={{ color: '#B0B0B0' }} />
//                       <span style={{ fontSize: '13px', color: '#6D6D6D' }}>{course.students ?? 0}</span>
//                     </div>
//                   </div>

//                   {/* Actions */}
//                   <div style={{ width: '120px', flexShrink: 0, display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
//                     <button
//                       onClick={() => openEditModal(course)}
//                       onMouseEnter={() => setHoveredBtn(`edit-${course._id}`)}
//                       onMouseLeave={() => setHoveredBtn(null)}
//                       style={{
//                         display: 'flex', alignItems: 'center', gap: '4px',
//                         padding: '5px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
//                         cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
//                         backgroundColor: hoveredBtn === `edit-${course._id}` ? '#171717' : '#F8F8FA',
//                         color: hoveredBtn === `edit-${course._id}` ? '#FFFFFF' : '#454545',
//                         border: hoveredBtn === `edit-${course._id}` ? '1px solid #171717' : '1px solid #D1D1D1',
//                       }}>
//                       <Edit3 size={12} /> Edit
//                     </button>
//                     <button
//                       onClick={() => handleDelete(course._id)}
//                       onMouseEnter={() => setHoveredBtn(`del-${course._id}`)}
//                       onMouseLeave={() => setHoveredBtn(null)}
//                       style={{
//                         display: 'flex', alignItems: 'center', justifyContent: 'center',
//                         width: '30px', height: '30px', borderRadius: '6px',
//                         cursor: 'pointer', transition: 'all 0.15s ease',
//                         backgroundColor: hoveredBtn === `del-${course._id}` ? '#171717' : '#F8F8FA',
//                         color: hoveredBtn === `del-${course._id}` ? '#FFFFFF' : '#B0B0B0',
//                         border: hoveredBtn === `del-${course._id}` ? '1px solid #171717' : '1px solid #D1D1D1',
//                       }}>
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Mobile Cards */}
//             <div className="grid grid-cols-1 gap-4 md:hidden">
//               {filtered.map(course => (
//                 <div key={course._id} style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', borderRadius: '0.75rem', overflow: 'hidden' }}>
//                   {course.thumbnail?.url && (
//                     <div style={{ width: '100%', height: '160px', overflow: 'hidden', backgroundColor: '#F8F8FA' }}>
//                       <img src={course.thumbnail.url} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//                     </div>
//                   )}
//                   <div style={{ padding: '1rem' }}>
//                     <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
//                       <h3 style={{ fontSize: '15px', fontWeight: 500, color: '#171717', margin: 0 }}>{course.title}</h3>
//                       {course.featured && <Star size={12} style={{ color: '#888888' }} />}
//                     </div>
//                     <p style={{ fontSize: '12px', color: '#888888', margin: '0 0 10px' }}>{course.slug}</p>
//                     <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
//                       {course.category && (
//                         <span style={{ fontSize: '11px', color: '#4F4F4F', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', borderRadius: '4px', padding: '2px 8px' }}>
//                           {course.category}
//                         </span>
//                       )}
//                       {course.level && (
//                         <span style={{ fontSize: '11px', color: '#4F4F4F', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', borderRadius: '4px', padding: '2px 8px' }}>
//                           {course.level}
//                         </span>
//                       )}
//                       <span style={{ fontSize: '11px', color: '#4F4F4F', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', borderRadius: '4px', padding: '2px 8px', display: 'flex', alignItems: 'center', gap: '3px' }}>
//                         <Users size={10} /> {course.students ?? 0}
//                       </span>
//                     </div>
//                     <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid #D1D1D1', paddingTop: '12px' }}>
//                       <button
//                         onClick={() => openEditModal(course)}
//                         onMouseEnter={() => setHoveredBtn(`medit-${course._id}`)}
//                         onMouseLeave={() => setHoveredBtn(null)}
//                         style={{
//                           flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
//                           padding: '7px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
//                           cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
//                           backgroundColor: hoveredBtn === `medit-${course._id}` ? '#171717' : '#F8F8FA',
//                           color: hoveredBtn === `medit-${course._id}` ? '#FFFFFF' : '#454545',
//                           border: hoveredBtn === `medit-${course._id}` ? '1px solid #171717' : '1px solid #D1D1D1',
//                         }}>
//                         <Edit3 size={13} /> Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(course._id)}
//                         onMouseEnter={() => setHoveredBtn(`mdel-${course._id}`)}
//                         onMouseLeave={() => setHoveredBtn(null)}
//                         style={{
//                           flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
//                           padding: '7px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
//                           cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
//                           backgroundColor: hoveredBtn === `mdel-${course._id}` ? '#171717' : '#F8F8FA',
//                           color: hoveredBtn === `mdel-${course._id}` ? '#FFFFFF' : '#454545',
//                           border: hoveredBtn === `mdel-${course._id}` ? '1px solid #171717' : '1px solid #D1D1D1',
//                         }}>
//                         <Trash2 size={13} /> Delete
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>

//       {/* Edit Modal */}
//       {showModal && editingCourse && (
//         <div className="fixed inset-0 flex items-start justify-center z-50 p-4 overflow-y-auto" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}>
//           <div className="w-full max-w-2xl my-8 rounded-xl overflow-hidden" style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', display: 'flex', flexDirection: 'column' }}>

//             {/* Modal Header */}
//             <div className="flex justify-between items-center px-5 py-4" style={{ borderBottom: '1px solid #D1D1D1' }}>
//               <h2 style={{ fontSize: '14px', fontWeight: 500, color: '#171717', margin: 0, fontFamily: font }}>Edit Course</h2>
//               <button
//                 onClick={() => { setShowModal(false); setEditingCourse(null); }}
//                 onMouseEnter={e => e.currentTarget.style.color = '#171717'}
//                 onMouseLeave={e => e.currentTarget.style.color = '#B0B0B0'}
//                 style={{ color: '#B0B0B0', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.15s' }}>
//                 <X size={18} />
//               </button>
//             </div>

//             {/* Modal Body */}
//             <form onSubmit={handleUpdate}>
//               <div className="p-5 space-y-3" style={{ maxHeight: '70vh', overflowY: 'auto' }}>

//                 <SectionLabel>Basic Info</SectionLabel>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   <InputField placeholder="Slug" value={editingCourse.slug || ''} onChange={e => setEditingCourse({ ...editingCourse, slug: e.target.value })} />
//                   <InputField placeholder="Category" value={editingCourse.category || ''} onChange={e => setEditingCourse({ ...editingCourse, category: e.target.value })} />
//                 </div>
//                 <InputField placeholder="Title" value={editingCourse.title || ''} onChange={e => setEditingCourse({ ...editingCourse, title: e.target.value })} />
//                 <InputField placeholder="Subtitle" value={editingCourse.subtitle || ''} onChange={e => setEditingCourse({ ...editingCourse, subtitle: e.target.value })} />
//                 <TextArea placeholder="Description" value={editingCourse.description || ''} onChange={e => setEditingCourse({ ...editingCourse, description: e.target.value })} />

//                 <SectionLabel>Details</SectionLabel>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   <select
//                     value={editingCourse.level || 'Beginner'}
//                     onChange={e => setEditingCourse({ ...editingCourse, level: e.target.value })}
//                     style={{
//                       width: '100%', padding: '8px 12px', fontSize: '13px',
//                       border: '1px solid #D1D1D1', borderRadius: '8px',
//                       color: '#454545', backgroundColor: '#FFFFFF',
//                       fontFamily: font, outline: 'none', boxSizing: 'border-box'
//                     }}
//                   >
//                     <option>Beginner</option>
//                     <option>Intermediate</option>
//                     <option>Advanced</option>
//                   </select>
//                   <InputField placeholder="Duration (e.g. 10 hours)" value={editingCourse.duration || ''} onChange={e => setEditingCourse({ ...editingCourse, duration: e.target.value })} />
//                 </div>
//                 <InputField type="number" placeholder="Students" value={editingCourse.students || 0} onChange={e => setEditingCourse({ ...editingCourse, students: parseInt(e.target.value) || 0 })} />
//                 <TextArea placeholder="About" value={editingCourse.about || ''} onChange={e => setEditingCourse({ ...editingCourse, about: e.target.value })} />
//                 <TextArea placeholder="Why Enroll" value={editingCourse.whyEnroll || ''} onChange={e => setEditingCourse({ ...editingCourse, whyEnroll: e.target.value })} />

//                 {/* Featured */}
//                 <label style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', border: '1px solid #D1D1D1', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#FFFFFF' }}>
//                   <input
//                     type="checkbox"
//                     checked={editingCourse.featured || false}
//                     onChange={e => setEditingCourse({ ...editingCourse, featured: e.target.checked })}
//                     style={{ width: '14px', height: '14px', accentColor: '#171717' }}
//                   />
//                   <span style={{ fontSize: '13px', color: '#454545', fontFamily: font }}>Featured Course</span>
//                 </label>

//                 {/* Thumbnail */}
//                 <SectionLabel>Thumbnail</SectionLabel>
//                 <div style={{ padding: '12px', border: '1px solid #D1D1D1', borderRadius: '8px', backgroundColor: '#F8F8FA' }}>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={e => setEditingCourse({ ...editingCourse, newThumbnail: e.target.files[0] })}
//                     style={{ fontSize: '13px', color: '#454545', fontFamily: font, width: '100%' }}
//                   />
//                   {(editingCourse.newThumbnail instanceof File || editingCourse.thumbnail?.url) && (
//                     <img
//                       src={editingCourse.newThumbnail instanceof File
//                         ? URL.createObjectURL(editingCourse.newThumbnail)
//                         : editingCourse.thumbnail.url}
//                       style={{ marginTop: '10px', width: '80px', height: '60px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #D1D1D1' }}
//                       alt="Thumbnail"
//                     />
//                   )}
//                   <p style={{ fontSize: '11px', color: '#888888', marginTop: '6px' }}>Leave empty to keep current thumbnail</p>
//                 </div>

//                 {/* What You Learn */}
//                 <SectionLabel>What You Learn</SectionLabel>
//                 <div className="space-y-2">
//                   {editingCourse.whatYouLearn?.map((item, idx) => (
//                     <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
//                       <InputField placeholder="Title" value={item.title} onChange={e => handleNestedChange('whatYouLearn', idx, 'title', e.target.value)} />
//                       <InputField placeholder="Caption" value={item.caption} onChange={e => handleNestedChange('whatYouLearn', idx, 'caption', e.target.value)} />
//                       <button
//                         type="button"
//                         onClick={() => removeNestedItem('whatYouLearn', idx)}
//                         onMouseEnter={() => setHoveredBtn(`wyl-${idx}`)}
//                         onMouseLeave={() => setHoveredBtn(null)}
//                         style={{
//                           padding: '8px', borderRadius: '6px', flexShrink: 0, cursor: 'pointer',
//                           backgroundColor: hoveredBtn === `wyl-${idx}` ? '#171717' : '#F8F8FA',
//                           color: hoveredBtn === `wyl-${idx}` ? '#FFFFFF' : '#B0B0B0',
//                           border: '1px solid #D1D1D1', transition: 'all 0.15s'
//                         }}>
//                         <X size={13} />
//                       </button>
//                     </div>
//                   ))}
//                   <button
//                     type="button"
//                     onClick={() => addNestedItem('whatYouLearn', { title: '', caption: '' })}
//                     onMouseEnter={() => setHoveredBtn('add-wyl')}
//                     onMouseLeave={() => setHoveredBtn(null)}
//                     style={{
//                       display: 'flex', alignItems: 'center', gap: '5px',
//                       padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
//                       cursor: 'pointer', fontFamily: font, transition: 'all 0.15s',
//                       backgroundColor: hoveredBtn === 'add-wyl' ? '#171717' : '#F8F8FA',
//                       color: hoveredBtn === 'add-wyl' ? '#FFFFFF' : '#454545',
//                       border: '1px solid #D1D1D1'
//                     }}>
//                     <Plus size={12} /> Add Item
//                   </button>
//                 </div>

//                 {/* Curriculum */}
//                 <SectionLabel>Curriculum</SectionLabel>
//                 <div className="space-y-2">
//                   {editingCourse.curriculum?.map((item, idx) => (
//                     <div key={idx} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
//                       <div className="space-y-2">
//                         <InputField placeholder="Section Title" value={item.title} onChange={e => handleNestedChange('curriculum', idx, 'title', e.target.value)} />
//                         <InputField placeholder="Tags (comma separated)" value={item.tags} onChange={e => handleNestedChange('curriculum', idx, 'tags', e.target.value)} />
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => removeNestedItem('curriculum', idx)}
//                         onMouseEnter={() => setHoveredBtn(`cur-${idx}`)}
//                         onMouseLeave={() => setHoveredBtn(null)}
//                         style={{
//                           marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px',
//                           padding: '5px 10px', borderRadius: '5px', fontSize: '11px',
//                           cursor: 'pointer', fontFamily: font, transition: 'all 0.15s',
//                           backgroundColor: hoveredBtn === `cur-${idx}` ? '#171717' : '#FFFFFF',
//                           color: hoveredBtn === `cur-${idx}` ? '#FFFFFF' : '#888888',
//                           border: '1px solid #D1D1D1'
//                         }}>
//                         <X size={11} /> Remove
//                       </button>
//                     </div>
//                   ))}
//                   <button
//                     type="button"
//                     onClick={() => addNestedItem('curriculum', { title: '', tags: '' })}
//                     onMouseEnter={() => setHoveredBtn('add-cur')}
//                     onMouseLeave={() => setHoveredBtn(null)}
//                     style={{
//                       display: 'flex', alignItems: 'center', gap: '5px',
//                       padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
//                       cursor: 'pointer', fontFamily: font, transition: 'all 0.15s',
//                       backgroundColor: hoveredBtn === 'add-cur' ? '#171717' : '#F8F8FA',
//                       color: hoveredBtn === 'add-cur' ? '#FFFFFF' : '#454545',
//                       border: '1px solid #D1D1D1'
//                     }}>
//                     <Plus size={12} /> Add Section
//                   </button>
//                 </div>
//               </div>

//               {/* Modal Footer */}
//               <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', padding: '1rem 1.25rem', borderTop: '1px solid #D1D1D1' }}>
//                 <button
//                   type="button"
//                   onClick={() => { setShowModal(false); setEditingCourse(null); }}
//                   onMouseEnter={() => setHoveredBtn('cancel')}
//                   onMouseLeave={() => setHoveredBtn(null)}
//                   style={{
//                     padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
//                     cursor: 'pointer', fontFamily: font, transition: 'all 0.15s',
//                     backgroundColor: '#F8F8FA', color: '#454545',
//                     border: hoveredBtn === 'cancel' ? '1px solid #888888' : '1px solid #D1D1D1',
//                   }}>
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={updateLoading}
//                   onMouseEnter={() => setHoveredBtn('save')}
//                   onMouseLeave={() => setHoveredBtn(null)}
//                   style={{
//                     display: 'flex', alignItems: 'center', gap: '6px',
//                     padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
//                     cursor: updateLoading ? 'not-allowed' : 'pointer', fontFamily: font, transition: 'all 0.15s',
//                     backgroundColor: updateLoading ? '#888888' : hoveredBtn === 'save' ? '#3D3D3D' : '#171717',
//                     color: '#FFFFFF', border: '1px solid #171717', opacity: updateLoading ? 0.7 : 1
//                   }}>
//                   <Save size={13} /> {updateLoading ? 'Saving...' : 'Save Changes'}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CoursesPage;












































import { useState, useEffect } from "react";
import axios from "axios";
import { Calendar } from "lucide-react";
import CourseClassesManager from "../components/parts/courses/CourseClassesManager";
import { Trash2, Edit3, Plus, Search, BookOpen, Users, Star, X, Clock, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CourseModal from "./CourseModel";

const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api";


const CoursesPage = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);

  const fetchAllCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/getCourses`);
      setCourses(res.data?.data ?? []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAllCourses(); }, []);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm("Delete this course?")) return;
    try {
      await axios.delete(`${API_URL}/deleteCourse/${id}`);
      fetchAllCourses();
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = courses.filter(c =>
    c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.slug?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full bg-gray-50 min-h-screen font-[Instrument_Sans,sans-serif]">
      <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-6 border-b border-gray-200">
          <div>
            <p className="text-[10px] text-gray-400 tracking-widest uppercase mb-1">Management</p>
            <h1 className="text-3xl font-medium text-gray-900 tracking-tight m-0">Courses</h1>
          </div>
          <button
            onClick={() => navigate("/courseForm/0")}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-colors whitespace-nowrap"
          >
            <Plus size={14} /> New Course
          </button>
        </div>

        {/* Search */}
        <div className="relative max-w-sm mb-6">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-600 outline-none focus:border-gray-400 placeholder:text-gray-400"
          />
        </div>

        {/* Count */}
        {courses.length > 0 && (
          <p className="text-xs text-gray-400 mb-5">
            {filtered.length} of {courses.length} courses
          </p>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-20">
            <span className="text-sm text-gray-400">Loading courses...</span>
          </div>
        )}

        {/* Empty */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-20 bg-white border border-dashed border-gray-200 rounded-xl">
            <div className="w-12 h-12 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center mx-auto mb-4">
              <BookOpen size={18} className="text-gray-400" />
            </div>
            <p className="text-sm font-medium text-gray-700 mb-1">
              {searchQuery ? "No results found" : "No courses yet"}
            </p>
            <p className="text-xs text-gray-400">
              {searchQuery ? "Try a different search term." : "Add your first course to get started."}
            </p>
          </div>
        )}

        {/* Desktop Table */}
        {!loading && filtered.length > 0 && (
          <>
            <div className="hidden md:block rounded-xl overflow-hidden border border-gray-200 bg-white">
              {/* Table Head */}
              <div className="grid grid-cols-[56px_2fr_1fr_1fr_1fr_120px] gap-4 px-5 py-3 border-b border-gray-100 bg-gray-50">
                <div />
                {["Title", "Category", "Level", "Students", "Actions"].map(h => (
                  <p key={h} className="text-[10px] font-medium text-gray-400 uppercase tracking-widest m-0">{h}</p>
                ))}
              </div>

              {/* Rows */}
              {filtered.map((course, idx) => (
                <div
                  key={course._id}
                  onClick={() => setSelectedCourse(course)}
                  className={`grid grid-cols-[56px_2fr_1fr_1fr_1fr_120px] gap-4 px-5 py-3 items-center cursor-pointer hover:bg-gray-50 transition-colors ${idx < filtered.length - 1 ? "border-b border-gray-100" : ""}`}
                >
                  {/* Thumb */}
                  <div className="w-14 h-10 rounded-md overflow-hidden bg-gray-100 border border-gray-200 flex items-center justify-center flex-shrink-0">
                    {course.thumbnail?.url
                      ? <img src={course.thumbnail.url} alt={course.title} className="w-full h-full object-cover" />
                      : <BookOpen size={14} className="text-gray-400" />}
                  </div>

                  {/* Title */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-medium text-gray-900 m-0 truncate">{course.title}</p>
                      {course.featured && <Star size={10} className="text-gray-400 flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-gray-400 m-0 truncate">{course.slug}</p>
                  </div>

                  {/* Category */}
                  <div className="min-w-0">
                    <span className="inline-block text-[11px] text-gray-500 bg-gray-50 border border-gray-200 rounded px-2 py-0.5 truncate max-w-full">
                      {course.category || "—"}
                    </span>
                  </div>

                  {/* Level */}
                  <p className="text-sm text-gray-500 m-0">{course.level || "—"}</p>

                  {/* Students */}
                  <div className="flex items-center gap-1.5">
                    <Users size={12} className="text-gray-400" />
                    <span className="text-sm text-gray-500">{course.students ?? 0}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 justify-end" onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => navigate(`/courseForm/${course._id}`)}
                      className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-colors"
                    >
                      <Edit3 size={11} /> Edit
                    </button>
                    <button
                      onClick={e => handleDelete(e, course._id)}
                      className="w-7 h-7 flex items-center justify-center rounded-md bg-gray-50 border border-gray-200 text-gray-400 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-colors"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Cards */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {filtered.map(course => (
                <div
                  key={course._id}
                  onClick={() => setSelectedCourse(course)}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:border-gray-400 transition-colors"
                >
                  {course.thumbnail?.url && (
                    <div className="w-full h-40 overflow-hidden bg-gray-100">
                      <img src={course.thumbnail.url} alt={course.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center gap-1.5 mb-1">
                      <h3 className="text-sm font-medium text-gray-900 m-0">{course.title}</h3>
                      {course.featured && <Star size={11} className="text-gray-400" />}
                    </div>
                    <p className="text-xs text-gray-400 mb-3">{course.slug}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {course.category && <span className="text-[11px] text-gray-500 bg-gray-50 border border-gray-200 rounded px-2 py-0.5">{course.category}</span>}
                      {course.level && <span className="text-[11px] text-gray-500 bg-gray-50 border border-gray-200 rounded px-2 py-0.5">{course.level}</span>}
                      <span className="text-[11px] text-gray-500 bg-gray-50 border border-gray-200 rounded px-2 py-0.5 flex items-center gap-1"><Users size={9} /> {course.students ?? 0}</span>
                    </div>
                    <div className="flex gap-2 pt-3 border-t border-gray-100" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => navigate(`/courseForm/${course._id}`)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-colors"
                      >
                        <Edit3 size={12} /> Edit
                      </button>
                      <button
                        onClick={e => handleDelete(e, course._id)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-gray-500 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-colors"
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <CourseModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onEdit={() => { navigate(`/courseForm/${selectedCourse._id}`); setSelectedCourse(null); }}
        />
      )}
    </div>
  );
};

export default CoursesPage;
