
// // // import { useEffect, useState } from "react";
// // // import api from "../services/api.js";


// // // import {
// // //     Trash2,
// // //     Edit3,
// // //     X,
// // //     Image,
// // //     Star,
// // //     Link as LinkIcon,

// // //     Hash,
// // //     AlignLeft,
// // //     Tag,

// // //     Save
// // // } from 'lucide-react';





// // // const Projects = () => {

// // //     const [projects, setProjects] = useState([]);
// // //     const [loading, setLoading] = useState(true);

// // //     // modal state
// // //     const [showModal, setShowModal] = useState(false);
// // //     const [selectedId, setSelectedId] = useState(null);

// // //     // full edit state
// // //     const [editData, setEditData] = useState({
// // //         id: "",
// // //         name: "",
// // //         thumbnailimage: "",
// // //         description: "",
// // //         category: "",
// // //         href: "",
// // //         screenshots: [],
// // //         Features: []
// // //     });

// // //     // GET ALL PROJECTS
// // //     const getProjects = async () => {
// // //         try {
// // //             const { data } = await api.get("/projects");
// // //             console.log(data.data, "The data form api")
// // //             setProjects(data.data);
// // //         } catch (error) {
// // //             console.log(error);
// // //         } finally {
// // //             setLoading(false);
// // //         }
// // //     };

// // //     useEffect(() => {

// // //         getProjects();


// // //     }, []);

// // //     // DELETE
// // //     const handleDelete = async (id) => {
// // //         try {
// // //             await api.delete(`/projects/delete/${id}`);
// // //             setProjects((prev) => prev.filter((item) => item._id !== id));
// // //             alert("Project Deleted");
// // //         } catch (error) {
// // //             console.log(error);
// // //         }
// // //     };

// // //     // OPEN MODAL (FULL DATA)
// // //     const openUpdateModal = (item) => {
// // //         setSelectedId(item._id);

// // //         setEditData({
// // //             id: item.id,
// // //             name: item.name,
// // //             thumbnailimage: item.thumbnailimage,
// // //             description: item.description,
// // //             category: item.category,
// // //             href: item.href,
// // //             screenshots: item.screenshots || [],
// // //             Features: item.Features || []
// // //         });

// // //         setShowModal(true);
// // //     };

// // //     // INPUT CHANGE
// // //     const handleChange = (e) => {
// // //         setEditData({
// // //             ...editData,
// // //             [e.target.name]: e.target.value
// // //         });
// // //     };

// // //     // SCREENSHOT CHANGE
// // //     const handleScreenshotChange = (idx, value) => {
// // //         const updated = [...editData.screenshots];
// // //         updated[idx] = value;
// // //         setEditData({ ...editData, screenshots: updated });
// // //     };

// // //     // FEATURE CHANGE
// // //     const handleFeatureChange = (idx, field, value) => {
// // //         const updated = [...editData.Features];
// // //         updated[idx][field] = value;
// // //         setEditData({ ...editData, Features: updated });
// // //     };

// // //     // UPDATE API
// // //     const handleUpdate = async () => {
// // //         try {
// // //             await api.put(`/projects/update/${selectedId}`, editData);

// // //             alert("Project Updated Successfully");

// // //             setShowModal(false);
// // //             getProjects();

// // //         } catch (error) {
// // //             console.log(error);
// // //         }
// // //     };

// // //     return (




// // //         <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6">
// // //             <div className="max-w-5xl mx-auto">

// // //                 <div className="mb-8">
// // //                     <h1 className="text-3xl sm:text-4xl font-light text-gray-800 tracking-tight">
// // //                         My <span className="font-medium">Projects</span>
// // //                     </h1>
// // //                     <div className="w-12 h-0.5 bg-gray-400 mt-2"></div>
// // //                 </div>

// // //                 {loading ? (
// // //                     <div className="flex justify-center items-center py-20">
// // //                         <div className="animate-pulse text-gray-500">Loading projects...</div>
// // //                     </div>
// // //                 ) : (
// // //                     <div className="grid grid-cols-1 gap-6 md:gap-8">
// // //                         {projects?.map((item) => (
// // //                             <div
// // //                                 key={item._id}
// // //                                 className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all hover:shadow-md hover:border-gray-300"
// // //                             >

// // //                                 {item.thumbnailimage && (
// // //                                     <div className="w-full h-48 md:h-56 overflow-hidden bg-gray-100">
// // //                                         <img
// // //                                             src={item.thumbnailimage}
// // //                                             alt={item.name}
// // //                                             className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
// // //                                         />
// // //                                     </div>
// // //                                 )}


// // //                                 <div className="p-5">

// // //                                     <div className="flex justify-between items-start gap-3 flex-wrap">
// // //                                         <div>
// // //                                             <h2 className="text-xl md:text-2xl font-semibold text-gray-800">{item.name}</h2>
// // //                                             <div className="flex items-center gap-2 mt-1">
// // //                                                 <Tag className="w-3.5 h-3.5 text-gray-400" />
// // //                                                 <span className="text-sm text-gray-500">{item.category || 'Uncategorized'}</span>
// // //                                             </div>
// // //                                         </div>
// // //                                         <div className="flex gap-2">
// // //                                             <button
// // //                                                 onClick={() => openUpdateModal(item)}
// // //                                                 className="group flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-all"
// // //                                             >
// // //                                                 <Edit3 className="w-3.5 h-3.5 group-hover:rotate-6 transition" />
// // //                                                 Update
// // //                                             </button>
// // //                                             <button
// // //                                                 onClick={() => handleDelete(item._id)}
// // //                                                 className="group flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-all"
// // //                                             >
// // //                                                 <Trash2 className="w-3.5 h-3.5 group-hover:scale-105 transition" />
// // //                                                 Delete
// // //                                             </button>
// // //                                         </div>
// // //                                     </div>



// // //                                     {item.description && (
// // //                                         <div className="mt-4 flex items-start gap-2 text-gray-600">
// // //                                             <AlignLeft className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
// // //                                             <p className="text-sm leading-relaxed">{item.description}</p>
// // //                                         </div>
// // //                                     )}


// // //                                     <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400 border-t border-gray-100 pt-3">
// // //                                         <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
// // //                                             <Hash className="w-3 h-3" />
// // //                                             <span className="font-mono">{item.id}</span>
// // //                                         </div>
// // //                                         {item.href && (
// // //                                             <a
// // //                                                 href={item.href}
// // //                                                 target="_blank"
// // //                                                 rel="noopener noreferrer"
// // //                                                 className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded hover:text-gray-700 transition"
// // //                                             >
// // //                                                 <LinkIcon className="w-3 h-3" />
// // //                                                 <span className="truncate max-w-[200px]">{item.href}</span>
// // //                                             </a>
// // //                                         )}
// // //                                     </div>


// // //                                     {item.screenshots?.length > 0 && (
// // //                                         <div className="mt-5">
// // //                                             <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1">
// // //                                                 <Image className="w-3.5 h-3.5" /> Screenshots ({item.screenshots.length})
// // //                                             </h3>
// // //                                             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
// // //                                                 {item.screenshots.map((img, i) => (
// // //                                                     <div key={i} className="aspect-square bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
// // //                                                         <img
// // //                                                             src={img}
// // //                                                             alt={`Screenshot ${i + 1}`}
// // //                                                             className="w-full h-full object-cover hover:scale-105 transition duration-300"
// // //                                                         />
// // //                                                     </div>
// // //                                                 ))}
// // //                                             </div>
// // //                                         </div>
// // //                                     )}


// // //                                     {item.Features?.length > 0 && (
// // //                                         <div className="mt-5">
// // //                                             <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1">
// // //                                                 <Star className="w-3.5 h-3.5" /> Features ({item.Features.length})
// // //                                             </h3>
// // //                                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
// // //                                                 {item.Features.map((f, i) => (
// // //                                                     <div key={i} className="border border-gray-100 rounded-lg p-3 bg-gray-50/30 hover:bg-gray-50 transition">
// // //                                                         <h4 className="font-medium text-gray-800 text-sm">{f.title}</h4>
// // //                                                         {f.caption && <p className="text-xs text-gray-500 mt-0.5">{f.caption}</p>}
// // //                                                         {f.image && (
// // //                                                             <div className="mt-2 w-full h-24 rounded-md overflow-hidden border border-gray-100">
// // //                                                                 <img src={f.image} alt={f.title} className="w-full h-full object-cover" />
// // //                                                             </div>
// // //                                                         )}
// // //                                                     </div>
// // //                                                 ))}
// // //                                             </div>
// // //                                         </div>
// // //                                     )}
// // //                                 </div>
// // //                             </div>
// // //                         ))}
// // //                     </div>
// // //                 )}


// // //                 {showModal && (
// // //                     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
// // //                         <div className="bg-white rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-lg border border-gray-200">

// // //                             <div className="sticky top-0 bg-white border-b border-gray-100 px-5 py-3 flex justify-between items-center">
// // //                                 <h2 className="text-base font-medium text-gray-800">Update Project</h2>
// // //                                 <button
// // //                                     onClick={() => setShowModal(false)}
// // //                                     className="text-gray-400 hover:text-gray-600 transition"
// // //                                 >
// // //                                     <X className="w-5 h-5" />
// // //                                 </button>
// // //                             </div>




// // //                             <div className="p-5 space-y-4" >




// // //                                 <div className="space-y-3">
// // //                                     <input
// // //                                         name="id"
// // //                                         value={editData.id}
// // //                                         onChange={handleChange}
// // //                                         className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
// // //                                         placeholder="ID"
// // //                                     />
// // //                                     <input
// // //                                         name="name"
// // //                                         value={editData.name}
// // //                                         onChange={handleChange}
// // //                                         className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
// // //                                         placeholder="Name"
// // //                                     />
// // //                                     <input
// // //                                         name="thumbnailimage"
// // //                                         value={editData.thumbnailimage}
// // //                                         onChange={handleChange}
// // //                                         className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
// // //                                         placeholder="Thumbnail URL"
// // //                                     />
// // //                                     <input
// // //                                         name="category"
// // //                                         value={editData.category}
// // //                                         onChange={handleChange}
// // //                                         className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
// // //                                         placeholder="Category"
// // //                                     />
// // //                                     <input
// // //                                         name="href"
// // //                                         value={editData.href}
// // //                                         onChange={handleChange}
// // //                                         className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
// // //                                         placeholder="URL (href)"
// // //                                     />
// // //                                     <textarea
// // //                                         name="description"
// // //                                         value={editData.description}
// // //                                         onChange={handleChange}
// // //                                         rows="2"
// // //                                         className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
// // //                                         placeholder="Description"
// // //                                     />
// // //                                 </div>

// // //                                 <div>
// // //                                     <h3 className="text-xs font-semibold text-gray-500 mb-1">Screenshots</h3>
// // //                                     {editData.screenshots.map((img, i) => (
// // //                                         <input
// // //                                             key={i}
// // //                                             value={img}
// // //                                             onChange={(e) => handleScreenshotChange(i, e.target.value)}
// // //                                             className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg mb-1"
// // //                                             placeholder={`Screenshot ${i + 1} URL`}
// // //                                         />
// // //                                     ))}
// // //                                 </div>


// // //                                 <div>
// // //                                     <h3 className="text-xs font-semibold text-gray-500 mb-1">Features</h3>
// // //                                     {editData.Features.map((f, i) => (
// // //                                         <div key={i} className="border border-gray-100 rounded-lg p-2 mb-2 bg-gray-50">
// // //                                             <input
// // //                                                 value={f.title}
// // //                                                 onChange={(e) => handleFeatureChange(i, "title", e.target.value)}
// // //                                                 className="w-full px-2 py-1 text-sm border border-gray-200 rounded mb-1"
// // //                                                 placeholder="Title"
// // //                                             />
// // //                                             <input
// // //                                                 value={f.caption}
// // //                                                 onChange={(e) => handleFeatureChange(i, "caption", e.target.value)}
// // //                                                 className="w-full px-2 py-1 text-sm border border-gray-200 rounded mb-1"
// // //                                                 placeholder="Caption"
// // //                                             />
// // //                                             <input
// // //                                                 value={f.image}
// // //                                                 onChange={(e) => handleFeatureChange(i, "image", e.target.value)}
// // //                                                 className="w-full px-2 py-1 text-sm border border-gray-200 rounded"
// // //                                                 placeholder="Image URL"
// // //                                             />
// // //                                         </div>
// // //                                     ))}
// // //                                 </div>
// // //                             </div>




// // //                             <div className="sticky bottom-0 bg-white border-t border-gray-100 px-5 py-3 flex justify-end gap-2">
// // //                                 <button
// // //                                     onClick={() => setShowModal(false)}
// // //                                     className="px-3 py-1.5 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50"
// // //                                 >
// // //                                     Cancel
// // //                                 </button>
// // //                                 <button
// // //                                     onClick={handleUpdate}
// // //                                     className="px-3 py-1.5 text-sm bg-gray-800 text-white rounded-lg hover:bg-black flex items-center gap-1"
// // //                                 >
// // //                                     <Save className="w-3.5 h-3.5" /> Save
// // //                                 </button>
// // //                             </div>
// // //                         </div>
// // //                     </div>
// // //                 )}
// // //             </div>
// // //         </div>













// // //     );
// // // };

// // // export default Projects;














































// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import api from "../services/api.js";
// // import {
// //     Trash2, Edit3, X, Image, Star, Link as LinkIcon,
// //     Hash, AlignLeft, Tag, Save, Plus
// // } from 'lucide-react';

// // const font = 'Instrument Sans, sans-serif';

// // const InputField = ({ name, value, onChange, placeholder, type = "text" }) => (
// //     <input
// //         name={name}
// //         value={value}
// //         onChange={onChange}
// //         type={type}
// //         placeholder={placeholder}
// //         style={{
// //             width: '100%', padding: '8px 12px', fontSize: '13px',
// //             border: '1px solid #D1D1D1', borderRadius: '8px',
// //             color: '#454545', backgroundColor: '#FFFFFF',
// //             fontFamily: font, outline: 'none'
// //         }}
// //         onFocus={e => e.target.style.borderColor = '#888888'}
// //         onBlur={e => e.target.style.borderColor = '#D1D1D1'}
// //     />
// // );

// // const Projects = () => {
// //     const navigate = useNavigate();
// //     const [projects, setProjects] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [showModal, setShowModal] = useState(false);
// //     const [selectedId, setSelectedId] = useState(null);
// //     const [editData, setEditData] = useState({
// //         id: "", name: "", thumbnailimage: "", description: "",
// //         category: "", href: "", screenshots: [], Features: []
// //     });

// //     const getProjects = async () => {
// //         try {
// //             const { data } = await api.get("/projects");
// //             setProjects(data.data);
// //         } catch (error) {
// //             console.log(error);
// //         } finally {
// //             setLoading(false);
// //         }
// //     };

// //     useEffect(() => { getProjects(); }, []);

// //     const handleDelete = async (id) => {
// //         try {
// //             await api.delete(`/projects/delete/${id}`);
// //             setProjects(prev => prev.filter(item => item._id !== id));
// //         } catch (error) {
// //             console.log(error);
// //         }
// //     };

// //     const openUpdateModal = (item) => {
// //         setSelectedId(item._id);
// //         setEditData({
// //             id: item.id, name: item.name, thumbnailimage: item.thumbnailimage,
// //             description: item.description, category: item.category, href: item.href,
// //             screenshots: item.screenshots || [], Features: item.Features || []
// //         });
// //         setShowModal(true);
// //     };

// //     const handleChange = (e) => setEditData({ ...editData, [e.target.name]: e.target.value });

// //     const handleScreenshotChange = (idx, value) => {
// //         const updated = [...editData.screenshots];
// //         updated[idx] = value;
// //         setEditData({ ...editData, screenshots: updated });
// //     };

// //     const handleFeatureChange = (idx, field, value) => {
// //         const updated = [...editData.Features];
// //         updated[idx][field] = value;
// //         setEditData({ ...editData, Features: updated });
// //     };

// //     const handleUpdate = async () => {
// //         try {
// //             await api.put(`/projects/update/${selectedId}`, editData);
// //             setShowModal(false);
// //             getProjects();
// //         } catch (error) {
// //             console.log(error);
// //         }
// //     };

// //     return (
// //         <div className="flex-1 min-h-screen overflow-y-auto" style={{ backgroundColor: '#F8F8FA', fontFamily: font }}>
// //             <div className="p-5 sm:p-7 lg:p-10 max-w-5xl mx-auto">

// //                 {/* Header */}
// //                 <div className="flex items-start justify-between gap-4 mb-8">
// //                     <div>
// //                         <h1 className="text-2xl sm:text-3xl font-medium" style={{ color: '#171717', letterSpacing: '-0.04em' }}>
// //                             Projects
// //                         </h1>
// //                         <p className="text-sm mt-1" style={{ color: '#6D6D6D' }}>
// //                             Manage and update your portfolio projects
// //                         </p>
// //                     </div>
// //                     <button
// //                         onClick={() => navigate('/projectCreate')}
// //                         className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium shrink-0 transition-all duration-150"
// //                         style={{ backgroundColor: '#171717', color: '#FFFFFF', border: '1px solid #171717', fontFamily: font }}
// //                         onMouseEnter={e => e.currentTarget.style.backgroundColor = '#3D3D3D'}
// //                         onMouseLeave={e => e.currentTarget.style.backgroundColor = '#171717'}
// //                     >
// //                         <Plus size={15} /> Create Project
// //                     </button>
// //                 </div>

// //                 {/* Loading */}
// //                 {loading && (
// //                     <div className="flex justify-center items-center py-24">
// //                         <span style={{ color: '#888888', fontSize: '14px' }}>Loading projects...</span>
// //                     </div>
// //                 )}

// //                 {/* Empty */}
// //                 {!loading && projects.length === 0 && (
// //                     <div className="flex flex-col items-center justify-center py-24">
// //                         <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
// //                             style={{ backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1' }}>
// //                             <Image size={36} style={{ color: '#B0B0B0' }} />
// //                         </div>
// //                         <h3 className="text-lg font-medium" style={{ color: '#171717' }}>No projects yet</h3>
// //                         <p className="text-sm mt-1.5" style={{ color: '#6D6D6D' }}>Create your first project to get started.</p>
// //                     </div>
// //                 )}

// //                 {/* Project Cards */}
// //                 {!loading && projects.length > 0 && (
// //                     <div className="space-y-5">
// //                         {projects.map(item => (
// //                             <div
// //                                 key={item._id}
// //                                 className="rounded-xl overflow-hidden"
// //                                 style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1' }}
// //                             >
// //                                 {/* Thumbnail */}
// //                                 {item.thumbnailimage && (
// //                                     <div className="w-full h-48 md:h-56 overflow-hidden" style={{ backgroundColor: '#F8F8FA' }}>
// //                                         <img
// //                                             src={item.thumbnailimage}
// //                                             alt={item.name}
// //                                             className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
// //                                         />
// //                                     </div>
// //                                 )}

// //                                 <div className="p-5">
// //                                     {/* Title + Actions */}
// //                                     <div className="flex justify-between items-start gap-3 flex-wrap">
// //                                         <div>
// //                                             <h2 className="text-lg font-medium" style={{ color: '#171717' }}>{item.name}</h2>
// //                                             <div className="flex items-center gap-1.5 mt-1">
// //                                                 <Tag size={12} style={{ color: '#B0B0B0' }} />
// //                                                 <span className="text-xs" style={{ color: '#888888' }}>{item.category || 'Uncategorized'}</span>
// //                                             </div>
// //                                         </div>
// //                                         <div className="flex gap-2">
// //                                             <button
// //                                                 onClick={() => openUpdateModal(item)}
// //                                                 className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150"
// //                                                 style={{ color: '#454545', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', fontFamily: font }}
// //                                                 onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#171717'; e.currentTarget.style.color = '#FFFFFF'; e.currentTarget.style.borderColor = '#171717'; }}
// //                                                 onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#F8F8FA'; e.currentTarget.style.color = '#454545'; e.currentTarget.style.borderColor = '#D1D1D1'; }}
// //                                             >
// //                                                 <Edit3 size={13} /> Update
// //                                             </button>
// //                                             <button
// //                                                 onClick={() => handleDelete(item._id)}
// //                                                 className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150"
// //                                                 style={{ color: '#454545', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', fontFamily: font }}
// //                                                 onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#171717'; e.currentTarget.style.color = '#FFFFFF'; e.currentTarget.style.borderColor = '#171717'; }}
// //                                                 onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#F8F8FA'; e.currentTarget.style.color = '#454545'; e.currentTarget.style.borderColor = '#D1D1D1'; }}
// //                                             >
// //                                                 <Trash2 size={13} /> Delete
// //                                             </button>
// //                                         </div>
// //                                     </div>

// //                                     {/* Description */}
// //                                     {item.description && (
// //                                         <div className="mt-4 flex items-start gap-2">
// //                                             <AlignLeft size={14} style={{ color: '#B0B0B0', marginTop: '2px', shrink: 0 }} />
// //                                             <p className="text-sm leading-relaxed" style={{ color: '#6D6D6D' }}>{item.description}</p>
// //                                         </div>
// //                                     )}

// //                                     {/* Meta */}
// //                                     <div className="mt-4 pt-3 flex flex-wrap gap-2" style={{ borderTop: '1px solid #D1D1D1' }}>
// //                                         <span className="flex items-center gap-1 px-2 py-1 rounded-md text-xs" style={{ color: '#888888', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1' }}>
// //                                             <Hash size={11} /> {item.id}
// //                                         </span>
// //                                         {item.href && (
// //                                             <a
// //                                                 href={item.href}
// //                                                 target="_blank"
// //                                                 rel="noopener noreferrer"
// //                                                 className="flex items-center gap-1 px-2 py-1 rounded-md text-xs transition-all"
// //                                                 style={{ color: '#888888', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1' }}
// //                                                 onMouseEnter={e => e.currentTarget.style.color = '#171717'}
// //                                                 onMouseLeave={e => e.currentTarget.style.color = '#888888'}
// //                                             >
// //                                                 <LinkIcon size={11} />
// //                                                 <span className="truncate max-w-[200px]">{item.href}</span>
// //                                             </a>
// //                                         )}
// //                                     </div>

// //                                     {/* Screenshots */}
// //                                     {item.screenshots?.length > 0 && (
// //                                         <div className="mt-5">
// //                                             <h3 className="text-xs font-medium uppercase tracking-widest mb-3 flex items-center gap-1.5" style={{ color: '#888888' }}>
// //                                                 <Image size={12} /> Screenshots ({item.screenshots.length})
// //                                             </h3>
// //                                             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
// //                                                 {item.screenshots.map((img, i) => (
// //                                                     <div key={i} className="aspect-square rounded-lg overflow-hidden" style={{ border: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
// //                                                         <img src={img} alt={`Screenshot ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition duration-300" />
// //                                                     </div>
// //                                                 ))}
// //                                             </div>
// //                                         </div>
// //                                     )}

// //                                     {/* Features */}
// //                                     {item.Features?.length > 0 && (
// //                                         <div className="mt-5">
// //                                             <h3 className="text-xs font-medium uppercase tracking-widest mb-3 flex items-center gap-1.5" style={{ color: '#888888' }}>
// //                                                 <Star size={12} /> Features ({item.Features.length})
// //                                             </h3>
// //                                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
// //                                                 {item.Features.map((f, i) => (
// //                                                     <div key={i} className="rounded-lg p-3" style={{ border: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
// //                                                         <h4 className="font-medium text-sm" style={{ color: '#171717' }}>{f.title}</h4>
// //                                                         {f.caption && <p className="text-xs mt-0.5" style={{ color: '#6D6D6D' }}>{f.caption}</p>}
// //                                                         {f.image && (
// //                                                             <div className="mt-2 w-full h-24 rounded-md overflow-hidden" style={{ border: '1px solid #D1D1D1' }}>
// //                                                                 <img src={f.image} alt={f.title} className="w-full h-full object-cover" />
// //                                                             </div>
// //                                                         )}
// //                                                     </div>
// //                                                 ))}
// //                                             </div>
// //                                         </div>
// //                                     )}
// //                                 </div>
// //                             </div>
// //                         ))}
// //                     </div>
// //                 )}
// //             </div>

// //             {/* Update Modal */}
// //             {showModal && (
// //                 <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}>
// //                     <div className="w-full max-w-md rounded-xl overflow-hidden" style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>

// //                         {/* Modal Header */}
// //                         <div className="flex justify-between items-center px-5 py-4" style={{ borderBottom: '1px solid #D1D1D1', backgroundColor: '#FFFFFF' }}>
// //                             <h2 className="text-sm font-medium" style={{ color: '#171717', fontFamily: font }}>Update Project</h2>
// //                             <button
// //                                 onClick={() => setShowModal(false)}
// //                                 style={{ color: '#B0B0B0' }}
// //                                 onMouseEnter={e => e.currentTarget.style.color = '#171717'}
// //                                 onMouseLeave={e => e.currentTarget.style.color = '#B0B0B0'}
// //                             >
// //                                 <X size={18} />
// //                             </button>
// //                         </div>

// //                         {/* Modal Body */}
// //                         <div className="overflow-y-auto p-5 space-y-3" style={{ flex: 1 }}>
// //                             {[
// //                                 { name: 'id', placeholder: 'ID' },
// //                                 { name: 'name', placeholder: 'Name' },
// //                                 { name: 'thumbnailimage', placeholder: 'Thumbnail URL' },
// //                                 { name: 'category', placeholder: 'Category' },
// //                                 { name: 'href', placeholder: 'URL (href)' },
// //                             ].map(f => (
// //                                 <InputField key={f.name} name={f.name} value={editData[f.name]} onChange={handleChange} placeholder={f.placeholder} />
// //                             ))}
// //                             <textarea
// //                                 name="description"
// //                                 value={editData.description}
// //                                 onChange={handleChange}
// //                                 rows={3}
// //                                 placeholder="Description"
// //                                 style={{
// //                                     width: '100%', padding: '8px 12px', fontSize: '13px',
// //                                     border: '1px solid #D1D1D1', borderRadius: '8px',
// //                                     color: '#454545', backgroundColor: '#FFFFFF',
// //                                     fontFamily: font, outline: 'none', resize: 'vertical'
// //                                 }}
// //                                 onFocus={e => e.target.style.borderColor = '#888888'}
// //                                 onBlur={e => e.target.style.borderColor = '#D1D1D1'}
// //                             />

// //                             {/* Screenshots */}
// //                             {editData.screenshots.length > 0 && (
// //                                 <div>
// //                                     <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: '#888888' }}>Screenshots</p>
// //                                     <div className="space-y-2">
// //                                         {editData.screenshots.map((img, i) => (
// //                                             <InputField key={i} value={img} onChange={e => handleScreenshotChange(i, e.target.value)} placeholder={`Screenshot ${i + 1} URL`} />
// //                                         ))}
// //                                     </div>
// //                                 </div>
// //                             )}

// //                             {/* Features */}
// //                             {editData.Features.length > 0 && (
// //                                 <div>
// //                                     <p className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: '#888888' }}>Features</p>
// //                                     <div className="space-y-2">
// //                                         {editData.Features.map((f, i) => (
// //                                             <div key={i} className="rounded-lg p-3 space-y-2" style={{ border: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
// //                                                 <InputField value={f.title} onChange={e => handleFeatureChange(i, 'title', e.target.value)} placeholder="Title" />
// //                                                 <InputField value={f.caption} onChange={e => handleFeatureChange(i, 'caption', e.target.value)} placeholder="Caption" />
// //                                                 <InputField value={f.image} onChange={e => handleFeatureChange(i, 'image', e.target.value)} placeholder="Image URL" />
// //                                             </div>
// //                                         ))}
// //                                     </div>
// //                                 </div>
// //                             )}
// //                         </div>

// //                         {/* Modal Footer */}
// //                         <div className="flex justify-end gap-2 px-5 py-4" style={{ borderTop: '1px solid #D1D1D1' }}>
// //                             <button
// //                                 onClick={() => setShowModal(false)}
// //                                 className="px-4 py-2 rounded-lg text-xs font-medium transition-all duration-150"
// //                                 style={{ color: '#454545', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', fontFamily: font }}
// //                                 onMouseEnter={e => e.currentTarget.style.borderColor = '#888888'}
// //                                 onMouseLeave={e => e.currentTarget.style.borderColor = '#D1D1D1'}
// //                             >
// //                                 Cancel
// //                             </button>
// //                             <button
// //                                 onClick={handleUpdate}
// //                                 className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-150"
// //                                 style={{ color: '#FFFFFF', backgroundColor: '#171717', border: '1px solid #171717', fontFamily: font }}
// //                                 onMouseEnter={e => e.currentTarget.style.backgroundColor = '#3D3D3D'}
// //                                 onMouseLeave={e => e.currentTarget.style.backgroundColor = '#171717'}
// //                             >
// //                                 <Save size={13} /> Save Changes
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>
// //             )}
// //         </div>
// //     );
// // };

// // export default Projects;







































// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api.js";
// import {
//     Trash2, Edit3, X, Image, Star, Link as LinkIcon,
//     Hash, AlignLeft, Tag, Save, Plus, Search
// } from 'lucide-react';

// const font = 'Instrument Sans, sans-serif';

// const InputField = ({ name, value, onChange, placeholder }) => (
//     <input
//         name={name}
//         value={value}
//         onChange={onChange}
//         placeholder={placeholder}
//         style={{
//             width: '100%', padding: '8px 12px', fontSize: '13px',
//             border: '1px solid #D1D1D1', borderRadius: '8px',
//             color: '#454545', backgroundColor: '#FFFFFF',
//             fontFamily: font, outline: 'none', boxSizing: 'border-box'
//         }}
//         onFocus={e => e.target.style.borderColor = '#888888'}
//         onBlur={e => e.target.style.borderColor = '#D1D1D1'}
//     />
// );

// const Projects = () => {
//     const navigate = useNavigate();
//     const [projects, setProjects] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [showModal, setShowModal] = useState(false);
//     const [selectedId, setSelectedId] = useState(null);
//     const [searchQuery, setSearchQuery] = useState('');
//     const [hoveredRow, setHoveredRow] = useState(null);
//     const [hoveredBtn, setHoveredBtn] = useState(null);
//     const [editData, setEditData] = useState({
//         id: "", name: "", thumbnailimage: "", description: "",
//         category: "", href: "", screenshots: [], Features: []
//     });

//     const getProjects = async () => {
//         try {
//             const { data } = await api.get("/api/projects");
//             setProjects(data.data);
//         } catch (error) {
//             console.log(error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => { getProjects(); }, []);

//     const handleDelete = async (id) => {
//         try {
//             await api.delete(`/projects/delete/${id}`);
//             setProjects(prev => prev.filter(item => item._id !== id));
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const openUpdateModal = (item) => {
//         setSelectedId(item._id);
//         setEditData({
//             id: item.id, name: item.name, thumbnailimage: item.thumbnailimage,
//             description: item.description, category: item.category, href: item.href,
//             screenshots: item.screenshots || [], Features: item.Features || []
//         });
//         setShowModal(true);
//     };

//     const handleChange = (e) => setEditData({ ...editData, [e.target.name]: e.target.value });

//     const handleScreenshotChange = (idx, value) => {
//         const updated = [...editData.screenshots];
//         updated[idx] = value;
//         setEditData({ ...editData, screenshots: updated });
//     };

//     const handleFeatureChange = (idx, field, value) => {
//         const updated = [...editData.Features];
//         updated[idx][field] = value;
//         setEditData({ ...editData, Features: updated });
//     };

//     const handleUpdate = async () => {
//         try {
//             await api.put(`/api/projects/update/${selectedId}`, editData);
//             setShowModal(false);
//             getProjects();
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const filtered = projects.filter(p =>
//         p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         p.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         p.id?.toLowerCase().includes(searchQuery.toLowerCase())
//     );

//     // Table columns config
//     const cols = [
//         { label: 'Thumbnail', width: '72px' },
//         { label: 'Name', flex: 2 },
//         { label: 'Category', flex: 1 },
//         { label: 'ID', flex: 1 },
//         { label: 'Link', flex: 1 },
//         { label: 'Actions', width: '120px' },
//     ];

//     return (
//         <div style={{width: "100%", backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: font }}>
//             <div className=" mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

//                 {/* ── Header ── */}
//                 <div
//                     className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
//                     style={{ borderBottom: '1px solid #D1D1D1', paddingBottom: '1.5rem' }}
//                 >
//                     <div>
//                         <p style={{ fontSize: '12px', color: '#888888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
//                             Management
//                         </p>
//                         <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500, color: '#171717', letterSpacing: '-0.04em', margin: 0 }}>
//                             Projects
//                         </h1>
//                     </div>
//                     <button
//                         onClick={() => navigate('/projectCreate')}
//                         onMouseEnter={() => setHoveredBtn('create')}
//                         onMouseLeave={() => setHoveredBtn(null)}
//                         style={{
//                             display: 'flex', alignItems: 'center', gap: '8px',
//                             padding: '10px 20px',
//                             backgroundColor: hoveredBtn === 'create' ? '#171717' : '#FFFFFF',
//                             color: hoveredBtn === 'create' ? '#FFFFFF' : '#454545',
//                             border: hoveredBtn === 'create' ? '1px solid #171717' : '1px solid #D1D1D1',
//                             borderRadius: '0.5rem', fontSize: '14px', fontWeight: 500,
//                             cursor: 'pointer', transition: 'all 0.2s ease',
//                             fontFamily: font, whiteSpace: 'nowrap'
//                         }}>
//                         <Plus size={15} /> New Project
//                     </button>
//                 </div>

//                 {/* ── Search ── */}
//                 <div className="mb-6" style={{ position: 'relative', maxWidth: '360px' }}>
//                     <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0B0' }} />
//                     <input
//                         type="text"
//                         placeholder="Search projects..."
//                         value={searchQuery}
//                         onChange={e => setSearchQuery(e.target.value)}
//                         style={{
//                             width: '100%', padding: '9px 12px 9px 36px',
//                             border: '1px solid #D1D1D1', borderRadius: '0.5rem',
//                             backgroundColor: '#FFFFFF', color: '#454545',
//                             fontSize: '14px', outline: 'none',
//                             fontFamily: font, boxSizing: 'border-box'
//                         }}
//                     />
//                 </div>

//                 {/* ── Count ── */}
//                 {projects.length > 0 && (
//                     <p style={{ fontSize: '13px', color: '#888888', marginBottom: '1.25rem' }}>
//                         {filtered.length} of {projects.length} projects
//                     </p>
//                 )}

//                 {/* ── Loading ── */}
//                 {loading && (
//                     <div style={{ textAlign: 'center', padding: '5rem 0' }}>
//                         <span style={{ fontSize: '14px', color: '#888888' }}>Loading projects...</span>
//                     </div>
//                 )}

//                 {/* ── Empty ── */}
//                 {!loading && filtered.length === 0 && (
//                     <div style={{
//                         textAlign: 'center', padding: '5rem 2rem',
//                         backgroundColor: '#FFFFFF', border: '1px dashed #D1D1D1',
//                         borderRadius: '0.75rem'
//                     }}>
//                         <div style={{
//                             width: '48px', height: '48px', borderRadius: '50%',
//                             backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
//                             display: 'flex', alignItems: 'center', justifyContent: 'center',
//                             margin: '0 auto 1rem'
//                         }}>
//                             <Search size={20} style={{ color: '#B0B0B0' }} />
//                         </div>
//                         <p style={{ fontSize: '15px', fontWeight: 500, color: '#3D3D3D', marginBottom: '4px' }}>
//                             {searchQuery ? 'No results found' : 'No projects yet'}
//                         </p>
//                         <p style={{ fontSize: '13px', color: '#888888' }}>
//                             {searchQuery ? 'Try a different search term.' : 'Create your first project to get started.'}
//                         </p>
//                     </div>
//                 )}

//                 {/* ── Desktop Table ── */}
//                 {!loading && filtered.length > 0 && (
//                     <>
//                         {/* Desktop view */}
//                         <div
//                             className="hidden md:block rounded-xl overflow-hidden"
//                             style={{ border: '1px solid #D1D1D1', backgroundColor: '#FFFFFF' }}
//                         >
//                             {/* Table Header Row */}
//                             <div
//                                 className="hidden md:flex items-center gap-4 px-5 py-3"
//                                 style={{ borderBottom: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}
//                             >
//                                 <div style={{ width: '56px', flexShrink: 0 }} />
//                                 <div style={{ flex: 2, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Name</div>
//                                 <div style={{ flex: 1, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Category</div>
//                                 <div style={{ flex: 1, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>ID</div>
//                                 <div style={{ flex: 1, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Link</div>
//                                 <div style={{ width: '120px', flexShrink: 0, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'right' }}>Actions</div>
//                             </div>

//                             {/* Table Rows */}
//                             {filtered.map((item, idx) => (
//                                 <div
//                                     key={item._id}
//                                     className="flex items-center gap-4 px-5 py-3"
//                                     onMouseEnter={() => setHoveredRow(item._id)}
//                                     onMouseLeave={() => setHoveredRow(null)}
//                                     style={{
//                                         borderBottom: idx < filtered.length - 1 ? '1px solid #D1D1D1' : 'none',
//                                         backgroundColor: hoveredRow === item._id ? '#F8F8FA' : '#FFFFFF',
//                                         transition: 'background-color 0.15s ease'
//                                     }}
//                                 >
//                                     {/* Thumbnail */}
//                                     <div style={{ width: '56px', height: '40px', flexShrink: 0, borderRadius: '6px', overflow: 'hidden', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1' }}>
//                                         {item.thumbnailimage
//                                             ? <img src={item.thumbnailimage} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//                                             : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//                                                 <Image size={16} style={{ color: '#B0B0B0' }} />
//                                               </div>
//                                         }
//                                     </div>

//                                     {/* Name + description */}
//                                     <div style={{ flex: 2, minWidth: 0 }}>
//                                         <p style={{ fontSize: '14px', fontWeight: 500, color: '#171717', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
//                                             {item.name}
//                                         </p>
//                                         {item.description && (
//                                             <p style={{ fontSize: '12px', color: '#888888', margin: '2px 0 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
//                                                 {item.description}
//                                             </p>
//                                         )}
//                                     </div>

//                                     {/* Category */}
//                                     <div style={{ flex: 1, minWidth: 0 }}>
//                                         <span style={{
//                                             display: 'inline-block', fontSize: '11px', color: '#4F4F4F',
//                                             backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
//                                             borderRadius: '4px', padding: '2px 8px',
//                                             whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%'
//                                         }}>
//                                             {item.category || 'Uncategorized'}
//                                         </span>
//                                     </div>

//                                     {/* ID */}
//                                     <div style={{ flex: 1, minWidth: 0 }}>
//                                         <span style={{ fontSize: '12px', color: '#888888', fontFamily: 'monospace', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>
//                                             {item.id || '—'}
//                                         </span>
//                                     </div>

//                                     {/* Link */}
//                                     <div style={{ flex: 1, minWidth: 0 }}>
//                                         {item.href
//                                             ? 
//                                             <a
//                                                 href={item.href}
//                                                 target="_blank"
//                                                 rel="noopener noreferrer"
//                                                 style={{ fontSize: '12px', color: '#888888', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
//                                                 onMouseEnter={e => e.currentTarget.style.color = '#171717'}
//                                                 onMouseLeave={e => e.currentTarget.style.color = '#888888'}
//                                             >
//                                                 <LinkIcon size={11} />
//                                                 <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>View</span>
//                                               </a>
//                                             : <span style={{ fontSize: '12px', color: '#B0B0B0' }}>—</span>
//                                         }
//                                     </div>

//                                     {/* Actions */}
//                                     <div style={{ width: '120px', flexShrink: 0, display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
//                                         <button
//                                             title="Edit"
//                                             onClick={() => openUpdateModal(item)}
//                                             onMouseEnter={() => setHoveredBtn(`edit-${item._id}`)}
//                                             onMouseLeave={() => setHoveredBtn(null)}
//                                             style={{
//                                                 display: 'flex', alignItems: 'center', gap: '4px',
//                                                 padding: '5px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
//                                                 cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
//                                                 backgroundColor: hoveredBtn === `edit-${item._id}` ? '#171717' : '#F8F8FA',
//                                                 color: hoveredBtn === `edit-${item._id}` ? '#FFFFFF' : '#454545',
//                                                 border: hoveredBtn === `edit-${item._id}` ? '1px solid #171717' : '1px solid #D1D1D1',
//                                             }}>
//                                             <Edit3 size={12} /> Edit
//                                         </button>
//                                         <button
//                                             title="Delete"
//                                             onClick={() => handleDelete(item._id)}
//                                             onMouseEnter={() => setHoveredBtn(`del-${item._id}`)}
//                                             onMouseLeave={() => setHoveredBtn(null)}
//                                             style={{
//                                                 display: 'flex', alignItems: 'center', justifyContent: 'center',
//                                                 width: '30px', height: '30px', borderRadius: '6px',
//                                                 cursor: 'pointer', transition: 'all 0.15s ease',
//                                                 backgroundColor: hoveredBtn === `del-${item._id}` ? '#171717' : '#F8F8FA',
//                                                 color: hoveredBtn === `del-${item._id}` ? '#FFFFFF' : '#B0B0B0',
//                                                 border: hoveredBtn === `del-${item._id}` ? '1px solid #171717' : '1px solid #D1D1D1',
//                                             }}>
//                                             <Trash2 size={13} />
//                                         </button>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>

//                         {/* ── Mobile Cards ── */}
//                         <div className="grid grid-cols-1 gap-4 md:hidden">
//                             {filtered.map(item => (
//                                 <div
//                                     key={item._id}
//                                     style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', borderRadius: '0.75rem', overflow: 'hidden' }}
//                                 >
//                                     {item.thumbnailimage && (
//                                         <div style={{ width: '100%', height: '160px', overflow: 'hidden', backgroundColor: '#F8F8FA' }}>
//                                             <img src={item.thumbnailimage} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//                                         </div>
//                                     )}
//                                     <div style={{ padding: '1rem' }}>
//                                         <h3 style={{ fontSize: '15px', fontWeight: 500, color: '#171717', margin: '0 0 4px', letterSpacing: '-0.02em' }}>{item.name}</h3>
//                                         {item.description && (
//                                             <p style={{ fontSize: '13px', color: '#6D6D6D', margin: '0 0 10px', lineHeight: 1.5 }}>
//                                                 {item.description.length > 80 ? item.description.substring(0, 80) + '…' : item.description}
//                                             </p>
//                                         )}
//                                         <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
//                                             <span style={{ fontSize: '11px', color: '#4F4F4F', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', borderRadius: '4px', padding: '2px 8px' }}>
//                                                 {item.category || 'Uncategorized'}
//                                             </span>
//                                             {item.id && (
//                                                 <span style={{ fontSize: '11px', color: '#888888', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', borderRadius: '4px', padding: '2px 8px', fontFamily: 'monospace' }}>
//                                                     {item.id}
//                                                 </span>
//                                             )}
//                                         </div>
//                                         <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid #D1D1D1', paddingTop: '12px' }}>
//                                             <button
//                                                 onClick={() => openUpdateModal(item)}
//                                                 onMouseEnter={() => setHoveredBtn(`medit-${item._id}`)}
//                                                 onMouseLeave={() => setHoveredBtn(null)}
//                                                 style={{
//                                                     flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
//                                                     padding: '7px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
//                                                     cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
//                                                     backgroundColor: hoveredBtn === `medit-${item._id}` ? '#171717' : '#F8F8FA',
//                                                     color: hoveredBtn === `medit-${item._id}` ? '#FFFFFF' : '#454545',
//                                                     border: hoveredBtn === `medit-${item._id}` ? '1px solid #171717' : '1px solid #D1D1D1',
//                                                 }}>
//                                                 <Edit3 size={13} /> Edit
//                                             </button>
//                                             <button
//                                                 onClick={() => handleDelete(item._id)}
//                                                 onMouseEnter={() => setHoveredBtn(`mdel-${item._id}`)}
//                                                 onMouseLeave={() => setHoveredBtn(null)}
//                                                 style={{
//                                                     flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
//                                                     padding: '7px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
//                                                     cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
//                                                     backgroundColor: hoveredBtn === `mdel-${item._id}` ? '#171717' : '#F8F8FA',
//                                                     color: hoveredBtn === `mdel-${item._id}` ? '#FFFFFF' : '#454545',
//                                                     border: hoveredBtn === `mdel-${item._id}` ? '1px solid #171717' : '1px solid #D1D1D1',
//                                                 }}>
//                                                 <Trash2 size={13} /> Delete
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </>
//                 )}
//             </div>

//             {/* ── Update Modal ── */}
//             {showModal && (
//                 <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}>
//                     <div className="w-full max-w-md rounded-xl overflow-hidden" style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
//                         <div className="flex justify-between items-center px-5 py-4" style={{ borderBottom: '1px solid #D1D1D1' }}>
//                             <h2 style={{ fontSize: '14px', fontWeight: 500, color: '#171717', margin: 0, fontFamily: font }}>Update Project</h2>
//                             <button
//                                 onClick={() => setShowModal(false)}
//                                 onMouseEnter={e => e.currentTarget.style.color = '#171717'}
//                                 onMouseLeave={e => e.currentTarget.style.color = '#B0B0B0'}
//                                 style={{ color: '#B0B0B0', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.15s' }}>
//                                 <X size={18} />
//                             </button>
//                         </div>

//                         <div className="overflow-y-auto p-5 space-y-3" style={{ flex: 1 }}>
//                             {[
//                                 { name: 'id', placeholder: 'ID' },
//                                 { name: 'name', placeholder: 'Name' },
//                                 { name: 'thumbnailimage', placeholder: 'Thumbnail URL' },
//                                 { name: 'category', placeholder: 'Category' },
//                                 { name: 'href', placeholder: 'URL (href)' },
//                             ].map(f => (
//                                 <InputField key={f.name} name={f.name} value={editData[f.name]} onChange={handleChange} placeholder={f.placeholder} />
//                             ))}
//                             <textarea
//                                 name="description"
//                                 value={editData.description}
//                                 onChange={handleChange}
//                                 rows={3}
//                                 placeholder="Description"
//                                 style={{
//                                     width: '100%', padding: '8px 12px', fontSize: '13px',
//                                     border: '1px solid #D1D1D1', borderRadius: '8px',
//                                     color: '#454545', backgroundColor: '#FFFFFF',
//                                     fontFamily: font, outline: 'none', resize: 'vertical', boxSizing: 'border-box'
//                                 }}
//                                 onFocus={e => e.target.style.borderColor = '#888888'}
//                                 onBlur={e => e.target.style.borderColor = '#D1D1D1'}
//                             />

//                             {editData.screenshots.length > 0 && (
//                                 <div>
//                                     <p style={{ fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Screenshots</p>
//                                     <div className="space-y-2">
//                                         {editData.screenshots.map((img, i) => (
//                                             <InputField key={i} value={img} onChange={e => handleScreenshotChange(i, e.target.value)} placeholder={`Screenshot ${i + 1} URL`} />
//                                         ))}
//                                     </div>
//                                 </div>
//                             )}

//                             {editData.Features.length > 0 && (
//                                 <div>
//                                     <p style={{ fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Features</p>
//                                     <div className="space-y-2">
//                                         {editData.Features.map((f, i) => (
//                                             <div key={i} className="space-y-2 p-3 rounded-lg" style={{ border: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
//                                                 <InputField value={f.title} onChange={e => handleFeatureChange(i, 'title', e.target.value)} placeholder="Title" />
//                                                 <InputField value={f.caption} onChange={e => handleFeatureChange(i, 'caption', e.target.value)} placeholder="Caption" />
//                                                 <InputField value={f.image} onChange={e => handleFeatureChange(i, 'image', e.target.value)} placeholder="Image URL" />
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>
//                             )}
//                         </div>

//                         <div className="flex justify-end gap-2 px-5 py-4" style={{ borderTop: '1px solid #D1D1D1' }}>
//                             <button
//                                 onClick={() => setShowModal(false)}
//                                 onMouseEnter={() => setHoveredBtn('cancel')}
//                                 onMouseLeave={() => setHoveredBtn(null)}
//                                 style={{
//                                     padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
//                                     cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
//                                     backgroundColor: '#F8F8FA', color: '#454545',
//                                     border: hoveredBtn === 'cancel' ? '1px solid #888888' : '1px solid #D1D1D1',
//                                 }}>
//                                 Cancel
//                             </button>
//                             <button
//                                 onClick={handleUpdate}
//                                 onMouseEnter={() => setHoveredBtn('save')}
//                                 onMouseLeave={() => setHoveredBtn(null)}
//                                 style={{
//                                     display: 'flex', alignItems: 'center', gap: '6px',
//                                     padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
//                                     cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
//                                     backgroundColor: hoveredBtn === 'save' ? '#3D3D3D' : '#171717',
//                                     color: '#FFFFFF', border: '1px solid #171717',
//                                 }}>
//                                 <Save size={13} /> Save Changes
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Projects;










































import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api.js";
import {
    Trash2, Edit3, X, ImageIcon, Star, Link as LinkIcon,
    Hash, AlignLeft, Tag, Save, Plus, Search
} from 'lucide-react';

const font = 'Instrument Sans, sans-serif';

const InputField = ({ name, value, onChange, placeholder }) => (
    <input
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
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

const TextArea = ({ name, value, onChange, placeholder, rows = 3 }) => (
    <textarea
        name={name} value={value} onChange={onChange} rows={rows} placeholder={placeholder}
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

const Projects = () => {
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [hoveredRow, setHoveredRow] = useState(null);
    const [hoveredBtn, setHoveredBtn] = useState(null);

    const [editData, setEditData] = useState({
        id: "", name: "", description: "", category: "", href: "",
        Features: []
        // thumbnail & screenshots are NOT editable as text URLs anymore
        // they are stored as { url, publicId } objects from Cloudinary
    });

    /* ── API ── */
    const getProjects = async () => {
        try {
            const { data } = await api.get("/api/projects");
            setProjects(data.data);
        } catch (err) { console.log(err); }
        finally { setLoading(false); }
    };

    useEffect(() => { getProjects(); }, []);

    const handleDelete = async (id) => {
        try {
            await api.delete(`/api/projects/delete/${id}`);
            setProjects(prev => prev.filter(item => item._id !== id));
        } catch (err) { console.log(err); }
    };

    const openUpdateModal = (item) => {
        setSelectedId(item._id);
        setEditData({
            id: item.id || "",
            name: item.name || "",
            description: item.description || "",
            category: item.category || "",
            href: item.href || "",
            Features: item.Features || [],
        });
        setShowModal(true);
    };

    const handleChange = (e) => setEditData({ ...editData, [e.target.name]: e.target.value });

    const handleFeatureChange = (idx, field, value) => {
        const updated = [...editData.Features];
        updated[idx][field] = value;
        setEditData({ ...editData, Features: updated });
    };

    const handleUpdate = async () => {
        try {
            await api.put(`/api/projects/update/${selectedId}`, editData);
            setShowModal(false);
            getProjects();
        } catch (err) { console.log(err); }
    };

    /* ── filtered list ── */
    const filtered = projects.filter(p =>
        p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.id?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    /* ── btn styles ── */
    const rowActionBtn = (key, wide = false) => ({
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
        padding: wide ? '5px 10px' : '0',
        width: wide ? 'auto' : '30px', height: '30px',
        borderRadius: '6px', fontSize: '12px', fontWeight: 500,
        cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
        backgroundColor: hoveredBtn === key ? '#171717' : '#F8F8FA',
        color: hoveredBtn === key ? '#FFFFFF' : wide ? '#454545' : '#B0B0B0',
        border: hoveredBtn === key ? '1px solid #171717' : '1px solid #D1D1D1',
    });

    /* ── render ── */
    return (
        <div style={{ width: "100%", backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: font }}>
            <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
                    style={{ borderBottom: '1px solid #D1D1D1', paddingBottom: '1.5rem' }}>
                    <div>
                        <p style={{ fontSize: '12px', color: '#888888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>Management</p>
                        <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500, color: '#171717', letterSpacing: '-0.04em', margin: 0 }}>Projects</h1>
                    </div>
                    <button
                        onClick={() => navigate('/projectCrud/0')}
                        onMouseEnter={() => setHoveredBtn('create')}
                        onMouseLeave={() => setHoveredBtn(null)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '8px',
                            padding: '10px 20px', borderRadius: '0.5rem',
                            fontSize: '14px', fontWeight: 500, cursor: 'pointer',
                            fontFamily: font, whiteSpace: 'nowrap', transition: 'all 0.2s ease',
                            backgroundColor: hoveredBtn === 'create' ? '#171717' : '#FFFFFF',
                            color: hoveredBtn === 'create' ? '#FFFFFF' : '#454545',
                            border: hoveredBtn === 'create' ? '1px solid #171717' : '1px solid #D1D1D1',
                        }}>
                        <Plus size={15} /> New Project
                    </button>
                </div>

                {/* Search */}
                <div className="mb-6" style={{ position: 'relative', maxWidth: '360px' }}>
                    <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0B0' }} />
                    <input
                        type="text" placeholder="Search projects..." value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        style={{
                            width: '100%', padding: '9px 12px 9px 36px',
                            border: '1px solid #D1D1D1', borderRadius: '0.5rem',
                            backgroundColor: '#FFFFFF', color: '#454545',
                            fontSize: '14px', outline: 'none', fontFamily: font, boxSizing: 'border-box'
                        }}
                    />
                </div>

                {/* Count */}
                {projects.length > 0 && (
                    <p style={{ fontSize: '13px', color: '#888888', marginBottom: '1.25rem' }}>
                        {filtered.length} of {projects.length} projects
                    </p>
                )}

                {/* Loading */}
                {loading && (
                    <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                        <span style={{ fontSize: '14px', color: '#888888' }}>Loading projects...</span>
                    </div>
                )}

                {/* Empty */}
                {!loading && filtered.length === 0 && (
                    <div style={{
                        textAlign: 'center', padding: '5rem 2rem',
                        backgroundColor: '#FFFFFF', border: '1px dashed #D1D1D1', borderRadius: '0.75rem'
                    }}>
                        <div style={{
                            width: '48px', height: '48px', borderRadius: '50%',
                            backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem'
                        }}>
                            <Search size={20} style={{ color: '#B0B0B0' }} />
                        </div>
                        <p style={{ fontSize: '15px', fontWeight: 500, color: '#3D3D3D', marginBottom: '4px' }}>
                            {searchQuery ? 'No results found' : 'No projects yet'}
                        </p>
                        <p style={{ fontSize: '13px', color: '#888888' }}>
                            {searchQuery ? 'Try a different search term.' : 'Create your first project to get started.'}
                        </p>
                    </div>
                )}

                {/* ── Desktop Table ── */}
                {!loading && filtered.length > 0 && (
                    <>
                        <div className="hidden md:block rounded-xl overflow-hidden" style={{ border: '1px solid #D1D1D1', backgroundColor: '#FFFFFF' }}>

                            {/* Header row */}
                            <div className="flex items-center gap-4 px-5 py-3" style={{ borderBottom: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
                                <div style={{ width: '56px', flexShrink: 0 }} />
                                {['Name', 'Category', 'ID', 'Link'].map((label, i) => (
                                    <div key={label} style={{ flex: i === 0 ? 2 : 1, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                                        {label}
                                    </div>
                                ))}
                                <div style={{ width: '120px', flexShrink: 0, fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'right' }}>Actions</div>
                            </div>

                            {/* Data rows */}
                            {filtered.map((item, idx) => (
                                <div
                                    key={item._id}
                                    className="flex items-center gap-4 px-5 py-3"
                                    onMouseEnter={() => setHoveredRow(item._id)}
                                    onMouseLeave={() => setHoveredRow(null)}
                                    style={{
                                        borderBottom: idx < filtered.length - 1 ? '1px solid #D1D1D1' : 'none',
                                        backgroundColor: hoveredRow === item._id ? '#F8F8FA' : '#FFFFFF',
                                        transition: 'background-color 0.15s ease'
                                    }}
                                >
                                    {/* Thumbnail — now thumbnail.url */}
                                    <div style={{ width: '56px', height: '40px', flexShrink: 0, borderRadius: '6px', overflow: 'hidden', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1' }}>
                                        {item.thumbnail?.url
                                            ? <img src={item.thumbnail.url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <ImageIcon size={16} style={{ color: '#B0B0B0' }} />
                                            </div>
                                        }
                                    </div>

                                    {/* Name + description */}
                                    <div style={{ flex: 2, minWidth: 0 }}>
                                        <p style={{ fontSize: '14px', fontWeight: 500, color: '#171717', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {item.name}
                                        </p>
                                        {item.description && (
                                            <p style={{ fontSize: '12px', color: '#888888', margin: '2px 0 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {item.description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Category */}
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <span style={{
                                            display: 'inline-block', fontSize: '11px', color: '#4F4F4F',
                                            backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
                                            borderRadius: '4px', padding: '2px 8px',
                                            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%'
                                        }}>
                                            {item.category || 'Uncategorized'}
                                        </span>
                                    </div>

                                    {/* ID */}
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <span style={{ fontSize: '12px', color: '#888888', fontFamily: 'monospace', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {item.id || '—'}
                                        </span>
                                    </div>

                                    {/* Link */}
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        {item.href
                                            ? <a href={item.href} target="_blank" rel="noopener noreferrer"
                                                style={{ fontSize: '12px', color: '#888888', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
                                                onMouseEnter={e => e.currentTarget.style.color = '#171717'}
                                                onMouseLeave={e => e.currentTarget.style.color = '#888888'}>
                                                <LinkIcon size={11} /> View
                                            </a>
                                            : <span style={{ fontSize: '12px', color: '#B0B0B0' }}>—</span>
                                        }
                                    </div>

                                    {/* Actions */}
                                    <div style={{ width: '120px', flexShrink: 0, display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                                        <button onClick={() => {navigate(`/projectCrud/${item._id}`)}}
                                            onMouseEnter={() => setHoveredBtn(`edit-${item._id}`)}
                                            onMouseLeave={() => setHoveredBtn(null)}
                                            style={rowActionBtn(`edit-${item._id}`, true)}>
                                            <Edit3 size={12} /> Edit
                                        </button>
                                        <button onClick={() => handleDelete(item._id)}
                                            onMouseEnter={() => setHoveredBtn(`del-${item._id}`)}
                                            onMouseLeave={() => setHoveredBtn(null)}
                                            style={rowActionBtn(`del-${item._id}`)}>
                                            <Trash2 size={13} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* ── Mobile Cards ── */}
                        <div className="grid grid-cols-1 gap-4 md:hidden">
                            {filtered.map(item => (
                                <div key={item._id} style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', borderRadius: '0.75rem', overflow: 'hidden' }}>
                                    {/* Thumbnail — thumbnail.url */}
                                    {item.thumbnail?.url && (
                                        <div style={{ width: '100%', height: '160px', overflow: 'hidden', backgroundColor: '#F8F8FA' }}>
                                            <img src={item.thumbnail.url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                    )}
                                    <div style={{ padding: '1rem' }}>
                                        <h3 style={{ fontSize: '15px', fontWeight: 500, color: '#171717', margin: '0 0 4px' }}>{item.name}</h3>
                                        {item.description && (
                                            <p style={{ fontSize: '13px', color: '#6D6D6D', margin: '0 0 10px', lineHeight: 1.5 }}>
                                                {item.description.length > 80 ? item.description.substring(0, 80) + '…' : item.description}
                                            </p>
                                        )}
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                                            <span style={{ fontSize: '11px', color: '#4F4F4F', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', borderRadius: '4px', padding: '2px 8px' }}>
                                                {item.category || 'Uncategorized'}
                                            </span>
                                            {item.id && (
                                                <span style={{ fontSize: '11px', color: '#888888', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', borderRadius: '4px', padding: '2px 8px', fontFamily: 'monospace' }}>
                                                    {item.id}
                                                </span>
                                            )}
                                        </div>

                                        {/* Screenshots grid — screenshots[i].url */}
                                        {item.screenshots?.length > 0 && (
                                            <div style={{ marginBottom: '12px' }}>
                                                <p style={{ fontSize: '11px', color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                                                    Screenshots ({item.screenshots.length})
                                                </p>
                                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px' }}>
                                                    {item.screenshots.map((ss, i) => (
                                                        <div key={i} style={{ aspectRatio: '2/1', borderRadius: '4px', overflow: 'hidden', border: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
                                                            <img src={ss.url} alt={`Screenshot ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Features */}
                                        {item.Features?.length > 0 && (
                                            <div style={{ marginBottom: '12px' }}>
                                                <p style={{ fontSize: '11px', color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                                                    Features ({item.Features.length})
                                                </p>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                    {item.Features.map((f, i) => (
                                                        <div key={i} style={{ padding: '8px 10px', borderRadius: '6px', border: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
                                                            <p style={{ fontSize: '13px', fontWeight: 500, color: '#171717', margin: 0 }}>{f.title}</p>
                                                            {f.caption && <p style={{ fontSize: '12px', color: '#6D6D6D', margin: '2px 0 0' }}>{f.caption}</p>}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid #D1D1D1', paddingTop: '12px' }}>
                                            {[
                                                { label: 'Edit', icon: <Edit3 size={13} />, key: `medit-${item._id}`, action: () => (console.log("THe edit is hitted") ,navigate(`/projectCrud/${item._id}`)) },
                                                { label: 'Delete', icon: <Trash2 size={13} />, key: `mdel-${item._id}`, action: () => handleDelete(item._id) },
                                            ].map(btn => (
                                                <button key={btn.key} onClick={btn.action}
                                                    onMouseEnter={() => setHoveredBtn(btn.key)}
                                                    onMouseLeave={() => setHoveredBtn(null)}
                                                    style={{
                                                        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
                                                        padding: '7px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
                                                        cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
                                                        backgroundColor: hoveredBtn === btn.key ? '#171717' : '#F8F8FA',
                                                        color: hoveredBtn === btn.key ? '#FFFFFF' : '#454545',
                                                        border: hoveredBtn === btn.key ? '1px solid #171717' : '1px solid #D1D1D1',
                                                    }}>
                                                    {btn.icon} {btn.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* ── Update Modal ── */}
            {/* {showModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}>
                    <div className="w-full max-w-md rounded-xl overflow-hidden" style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>

                        <div className="flex justify-between items-center px-5 py-4" style={{ borderBottom: '1px solid #D1D1D1' }}>
                            <h2 style={{ fontSize: '14px', fontWeight: 500, color: '#171717', margin: 0, fontFamily: font }}>Update Project</h2>
                            <button onClick={() => setShowModal(false)}
                                onMouseEnter={e => e.currentTarget.style.color = '#171717'}
                                onMouseLeave={e => e.currentTarget.style.color = '#B0B0B0'}
                                style={{ color: '#B0B0B0', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.15s' }}>
                                <X size={18} />
                            </button>
                        </div>

                        <div className="overflow-y-auto p-5 space-y-3" style={{ flex: 1 }}>

                            {[
                                { name: 'id', placeholder: 'ID' },
                                { name: 'name', placeholder: 'Name' },
                                { name: 'category', placeholder: 'Category' },
                                { name: 'href', placeholder: 'URL (href)' },
                            ].map(f => (
                                <InputField key={f.name} name={f.name} value={editData[f.name]} onChange={handleChange} placeholder={f.placeholder} />
                            ))}

                            <TextArea name="description" value={editData.description} onChange={handleChange} placeholder="Description" />

                            <p style={{ fontSize: '11px', color: '#888888', fontFamily: font, padding: '8px 12px', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', borderRadius: '8px' }}>
                                To update thumbnail or screenshots, delete and re-create the project.
                            </p>

                            {editData.Features.length > 0 && (
                                <div>
                                    <p style={{ fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Features</p>
                                    <div className="space-y-2">
                                        {editData.Features.map((f, i) => (
                                            <div key={i} className="space-y-2 p-3 rounded-lg" style={{ border: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
                                                <InputField value={f.title} onChange={e => handleFeatureChange(i, 'title', e.target.value)} placeholder="Title" />
                                                <InputField value={f.caption} onChange={e => handleFeatureChange(i, 'caption', e.target.value)} placeholder="Caption" />
                                                <InputField value={f.image} onChange={e => handleFeatureChange(i, 'image', e.target.value)} placeholder="Image URL" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end gap-2 px-5 py-4" style={{ borderTop: '1px solid #D1D1D1' }}>
                            <button onClick={() => setShowModal(false)}
                                onMouseEnter={() => setHoveredBtn('cancel')}
                                onMouseLeave={() => setHoveredBtn(null)}
                                style={{
                                    padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
                                    cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
                                    backgroundColor: '#F8F8FA', color: '#454545',
                                    border: hoveredBtn === 'cancel' ? '1px solid #888888' : '1px solid #D1D1D1',
                                }}>
                                Cancel
                            </button>
                            <button onClick={handleUpdate}
                                onMouseEnter={() => setHoveredBtn('save')}
                                onMouseLeave={() => setHoveredBtn(null)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '6px',
                                    padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
                                    cursor: 'pointer', fontFamily: font, transition: 'all 0.15s ease',
                                    backgroundColor: hoveredBtn === 'save' ? '#3D3D3D' : '#171717',
                                    color: '#FFFFFF', border: '1px solid #171717',
                                }}>
                                <Save size={13} /> Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )} */}
        </div>
    );
};

export default Projects;