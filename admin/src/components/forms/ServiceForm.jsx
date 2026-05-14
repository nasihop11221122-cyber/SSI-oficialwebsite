// // import { useState, useEffect } from "react";
// // import { Button } from "../common/Button";
// // import api from "../../services/api.js";
// // import toast from "react-hot-toast";
// // import { Spinner } from "../common/Spinner.jsx";

// // // ─── Helpers ─────────────────

// // const newBenefit = () => ({ title: "", caption: "" });

// // const newSubCategory = () => ({
// //     id: "",
// //     title: "",
// //     subtitle: "",
// //     description: "",
// //     about: "",
// //     images: [null, null],   // File objects (or existing URL strings on edit)
// //     benefits: [newBenefit()],
// //     whyTake: "",
// // });

// // const defaultForm = {
// //     id: "",
// //     title: "",
// //     thumbnail: null,
// //     subCategories: [],
// // };

// // // ─── Reusable input classes ──────────────

// // const inputCls =
// //     "border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 w-full";

// // const textareaCls =
// //     "border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none w-full";



// // // ─── Component ────────────────────────────────────────────────────────────────

// // export const ServiceForm = ({ mode, initialData, closeModal, refreshServices }) => {
// //     const [preview, setPreview] = useState(null);
// //     const [loading, setLoading] = useState(false);
// //     const [openSubs, setOpenSubs] = useState([]);
// //     const [formData, setFormData] = useState(defaultForm);

// //     // subImagePreviews[subIdx][imgIdx] = object URL or existing URL string
// //     const [subImagePreviews, setSubImagePreviews] = useState([]);


// //     // ── Populate on edit ──
// //     useEffect(() => {
// //         try {
// //             if (mode === "edit" && initialData) {
// //                 setFormData(initialData);
// //                 if (initialData.thumbnail) setPreview(initialData.thumbnail);
// //                 // existing images are URL strings — use them as previews directly
// //                 if (initialData.subCategories) {
// //                     setSubImagePreviews(
// //                         initialData.subCategories.map((sub) => sub.images.map((img) => img || null))
// //                     );
// //                 }
// //             }
// //         } catch (err) {
// //             toast.error(err.message);
// //         }
// //     }, [mode, initialData]);


// //     // ── Toggle subCategory accordion ──
// //     const toggleSub = (i) =>
// //         setOpenSubs((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));


// //     // ──────────────────────────────
// //     // Change handlers
// //     // ──────────────────────────────

// //     /** Top-level fields (id, title) + thumbnail file */
// //     const handleChange = (e) => {
// //         const { name, value, files } = e.target;
// //         if (files?.[0]) {
// //             setFormData((p) => ({ ...p, thumbnail: files[0] }));
// //             setPreview(URL.createObjectURL(files[0]));
// //         }
// //         else {
// //             setFormData((p) => ({ ...p, [name]: value }));
// //         }
// //     };


// //     /** Any scalar field inside a subCategory */
// //     const handleSubChange = (subIdx, field, value) => {
// //         setFormData((p) => {
// //             const subs = [...p.subCategories];
// //             subs[subIdx] = { ...subs[subIdx], [field]: value };
// //             return { ...p, subCategories: subs };
// //         });
// //     };

// //     /** One image FILE inside a subCategory */
// //     const handleImageChange = (subIdx, imgIdx, file) => {
// //         // Update File in formData
// //         setFormData((p) => {
// //             const subs = [...p.subCategories];
// //             const imgs = [...subs[subIdx].images];
// //             imgs[imgIdx] = file;
// //             subs[subIdx] = { ...subs[subIdx], images: imgs };
// //             return { ...p, subCategories: subs };
// //         });
// //         // Update preview
// //         setSubImagePreviews((p) => {
// //             const updated = p.map((row) => [...row]);
// //             if (!updated[subIdx]) updated[subIdx] = [];
// //             updated[subIdx][imgIdx] = file ? URL.createObjectURL(file) : null;
// //             return updated;
// //         });
// //     };

// //     /** One benefit field (title/caption) inside a subCategory */
// //     const handleBenefitChange = (subIdx, benIdx, field, value) => {
// //         setFormData((p) => {
// //             const subs = [...p.subCategories];
// //             const bens = [...subs[subIdx].benefits];
// //             bens[benIdx] = { ...bens[benIdx], [field]: value };
// //             subs[subIdx] = { ...subs[subIdx], benefits: bens };
// //             return { ...p, subCategories: subs };
// //         });
// //     };


// //     // ─────────────────────────────────────────────────────────────────────────
// //     // Add / Remove helpers
// //     // ─────────────────────────────────────────────────────────────────────────

// //     const addSubCategory = () => {
// //         setFormData((p) => ({ ...p, subCategories: [...p.subCategories, newSubCategory()] }));
// //         setSubImagePreviews((p) => [...p, [null, null]]); // two empty slots
// //         setOpenSubs((p) => [...p, formData.subCategories.length]);
// //     };

// //     const removeSubCategory = (subIdx) => {
// //         setFormData((p) => ({
// //             ...p,
// //             subCategories: p.subCategories.filter((_, i) => i !== subIdx),
// //         }));
// //         setSubImagePreviews((p) => p.filter((_, i) => i !== subIdx));
// //         setOpenSubs((p) => p.filter((x) => x !== subIdx).map((x) => (x > subIdx ? x - 1 : x)));
// //     };

// //     const addImage = (subIdx) => {
// //         setFormData((p) => {
// //             const subs = [...p.subCategories];
// //             subs[subIdx] = { ...subs[subIdx], images: [...subs[subIdx].images, null] };
// //             return { ...p, subCategories: subs };
// //         });
// //         setSubImagePreviews((p) => {
// //             const updated = p.map((row) => [...row]);
// //             if (!updated[subIdx]) updated[subIdx] = [];
// //             updated[subIdx].push(null);
// //             return updated;
// //         });
// //     };

// //     const removeImage = (subIdx, imgIdx) => {
// //         setFormData((p) => {
// //             const subs = [...p.subCategories];
// //             subs[subIdx] = {
// //                 ...subs[subIdx],
// //                 images: subs[subIdx].images.filter((_, i) => i !== imgIdx),
// //             };
// //             return { ...p, subCategories: subs };
// //         });
// //         setSubImagePreviews((p) => {
// //             const updated = p.map((row) => [...row]);
// //             updated[subIdx] = updated[subIdx].filter((_, i) => i !== imgIdx);
// //             return updated;
// //         });
// //     };

// //     const addBenefit = (subIdx) => {
// //         setFormData((p) => {
// //             const subs = [...p.subCategories];
// //             subs[subIdx] = { ...subs[subIdx], benefits: [...subs[subIdx].benefits, newBenefit()] };
// //             return { ...p, subCategories: subs };
// //         });
// //     };

// //     const removeBenefit = (subIdx, benIdx) => {
// //         setFormData((p) => {
// //             const subs = [...p.subCategories];
// //             subs[subIdx] = {
// //                 ...subs[subIdx],
// //                 benefits: subs[subIdx].benefits.filter((_, i) => i !== benIdx),
// //             };
// //             return { ...p, subCategories: subs };
// //         });
// //     };

// //     // ─────────────────────────────────────────────────────────────────────────
// //     // Submit
// //     // ─────────────────────────────────────────────────────────────────────────

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setLoading(true);
// //         try {
// //             const dataToSend = new FormData();
// //             dataToSend.append("id", formData.id);
// //             dataToSend.append("title", formData.title);
// //             if (formData.thumbnail instanceof File)
// //                 dataToSend.append("thumbnail", formData.thumbnail);

// //             // Send subCategories metadata as JSON (without image files)
// //             const subsMeta = formData.subCategories.map((sub) => ({
// //                 ...sub,
// //                 images: sub.images.map((img) => (img instanceof File ? "" : img || "")),
// //             }));
// //             dataToSend.append("subCategories", JSON.stringify(subsMeta));

// //             // Append each sub image file with key: subImage_subIdx_imgIdx
// //             formData.subCategories.forEach((sub, subIdx) => {
// //                 sub.images.forEach((img, imgIdx) => {
// //                     if (img instanceof File) {
// //                         dataToSend.append(`subImage_${subIdx}_${imgIdx}`, img);
// //                     }
// //                 });
// //             });

// //             if (mode === "create") {
// //                 const res = await api.post("/api/services", dataToSend);
// //                 toast.success(res.data.msg);
// //             }
// //             else {
// //                 const res = await api.put(`/api/services/${initialData._id}`, dataToSend);
// //                 toast.success(res.data.msg);
// //             }

// //             refreshServices();
// //             closeModal();
// //         }
// //         catch (err) {
// //             toast.error(err.message);
// //         }
// //         finally {
// //             setLoading(false);
// //         }
// //     };

// //     // ─────────────────────────────────────────────────────────────────────────
// //     // Render
// //     // ─────────────────────────────────────────────────────────────────────────

// //     return (
// //         <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-h-[80vh] overflow-y-auto pr-1">

// //             {/* ── Thumbnail Upload ── */}
// //             <div className="flex flex-col items-center gap-1">
// //                 <label htmlFor="thumbnailUpload" className="cursor-pointer group relative">
// //                     <div className="w-20 h-20 rounded-full border-2 border-dashed border-cyan-400 flex items-center justify-center overflow-hidden bg-cyan-50 hover:border-cyan-600 transition">
// //                         {preview ? (
// //                             <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-full" />
// //                         ) : (
// //                             <span className="text-3xl">📷</span>
// //                         )}
// //                     </div>
// //                     <span className="absolute bottom-0 right-0 bg-cyan-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">✎</span>
// //                 </label>
// //                 <input id="thumbnailUpload" type="file" name="thumbnail" accept="image/*"
// //                     onChange={handleChange} className="hidden" />
// //                 <span className="text-xs text-gray-400">Thumbnail</span>
// //             </div>

// //             {/* ── Top-Level Fields ── */}
// //             <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
// //                 <input type="number" name="id" placeholder="Service ID (e.g. 1)"
// //                     value={formData.id} onChange={handleChange} required className={inputCls} />
// //                 <input type="text" name="title" placeholder="Service Title (e.g. Web Development)"
// //                     value={formData.title} onChange={handleChange} required className={inputCls} />
// //             </div>

// //             {/* ── Sub-Categories ── */}
// //             <div className="flex flex-col gap-3">
// //                 <div className="flex items-center justify-between">
// //                     <h3 className="text-sm font-semibold text-cyan-700">Sub-Categories</h3>
// //                     <button type="button" onClick={addSubCategory}
// //                         className="text-xs bg-cyan-100 hover:bg-cyan-200 text-cyan-700 px-2 py-1 rounded-lg transition font-medium">
// //                         + Add Sub-Category
// //                     </button>
// //                 </div>

// //                 {formData.subCategories.length === 0 && (
// //                     <p className="text-xs text-gray-400 text-center py-3 border border-dashed border-cyan-200 rounded-lg">
// //                         No sub-categories yet. Click "+ Add Sub-Category" to begin.
// //                     </p>
// //                 )}

// //                 {formData.subCategories.map((sub, subIdx) => (
// //                     <div key={subIdx} className="border border-cyan-200 rounded-xl overflow-hidden">

// //                         {/* Accordion Header */}
// //                         <div className="flex items-center justify-between bg-cyan-50 px-3 py-2 cursor-pointer"
// //                             onClick={() => toggleSub(subIdx)}>
// //                             <span className="text-sm font-medium text-cyan-800 truncate">
// //                                 {sub.title || `Sub-Category ${subIdx + 1}`}
// //                             </span>
// //                             <div className="flex items-center gap-2">
// //                                 <button type="button" onClick={(e) => { e.stopPropagation(); removeSubCategory(subIdx); }}
// //                                     className="text-xs text-red-400 hover:text-red-600 transition">✕ Remove</button>
// //                                 <span className="text-cyan-400 text-xs">{openSubs.includes(subIdx) ? "▲" : "▼"}</span>
// //                             </div>
// //                         </div>

// //                         {/* Accordion Body */}
// //                         {openSubs.includes(subIdx) && (
// //                             <div className="flex flex-col gap-3 p-3 bg-white">

// //                                 {/* IDs + Titles */}
// //                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
// //                                     <input type="text" placeholder='Sub-Category ID (e.g. "1-1")'
// //                                         value={sub.id}
// //                                         onChange={(e) => handleSubChange(subIdx, "id", e.target.value)}
// //                                         className={inputCls} />
// //                                     <input type="text" placeholder="Sub-Category Title"
// //                                         value={sub.title}
// //                                         onChange={(e) => handleSubChange(subIdx, "title", e.target.value)}
// //                                         required className={inputCls} />
// //                                 </div>

// //                                 <input type="text" placeholder="Subtitle (short tagline)"
// //                                     value={sub.subtitle}
// //                                     onChange={(e) => handleSubChange(subIdx, "subtitle", e.target.value)}
// //                                     className={inputCls} />

// //                                 <textarea placeholder="Description (1-2 sentences)" rows={2}
// //                                     value={sub.description}
// //                                     onChange={(e) => handleSubChange(subIdx, "description", e.target.value)}
// //                                     required className={textareaCls} />

// //                                 <textarea placeholder="About (detailed paragraph)" rows={3}
// //                                     value={sub.about}
// //                                     onChange={(e) => handleSubChange(subIdx, "about", e.target.value)}
// //                                     className={textareaCls} />

// //                                 <textarea placeholder="Why Take (compelling reason for clients)" rows={2}
// //                                     value={sub.whyTake}
// //                                     onChange={(e) => handleSubChange(subIdx, "whyTake", e.target.value)}
// //                                     className={textareaCls} />

// //                                 {/* Images */}
// //                                 <div className="flex flex-col gap-2">
// //                                     <div className="flex items-center justify-between">
// //                                         <span className="text-xs font-semibold text-cyan-600">Images</span>
// //                                         <button type="button" onClick={() => addImage(subIdx)}
// //                                             className="text-xs text-cyan-600 hover:underline">+ Add Image</button>
// //                                     </div>
// //                                     <div className="flex flex-wrap gap-2">
// //                                         {sub.images.map((_, imgIdx) => {
// //                                             const previewUrl = subImagePreviews?.[subIdx]?.[imgIdx] || null;
// //                                             const inputId = `subImg_${subIdx}_${imgIdx}`;
// //                                             return (
// //                                                 <div key={imgIdx} className="relative group">
// //                                                     <label htmlFor={inputId} className="cursor-pointer block">
// //                                                         <div className="w-16 h-16 rounded-lg border-2 border-dashed border-cyan-300 bg-cyan-50 flex items-center justify-center overflow-hidden hover:border-cyan-500 transition">
// //                                                             {previewUrl ? (
// //                                                                 <img src={previewUrl} alt={`img-${imgIdx}`}
// //                                                                     className="w-full h-full object-cover rounded-lg" />
// //                                                             ) : (
// //                                                                 <span className="text-xl">🖼️</span>
// //                                                             )}
// //                                                         </div>
// //                                                         <span className="absolute bottom-0 right-0 bg-cyan-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">✎</span>
// //                                                     </label>
// //                                                     <input id={inputId} type="file" accept="image/*"
// //                                                         onChange={(e) => handleImageChange(subIdx, imgIdx, e.target.files?.[0] || null)}
// //                                                         className="hidden" />
// //                                                     {sub.images.length > 1 && (
// //                                                         <button type="button" onClick={() => removeImage(subIdx, imgIdx)}
// //                                                             className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full w-4 h-4 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
// //                                                             ✕
// //                                                         </button>
// //                                                     )}
// //                                                 </div>
// //                                             );
// //                                         })}
// //                                     </div>
// //                                 </div>

// //                                 {/* Benefits */}
// //                                 <div className="flex flex-col gap-2">
// //                                     <div className="flex items-center justify-between">
// //                                         <span className="text-xs font-semibold text-cyan-600">Benefits</span>
// //                                         <button type="button" onClick={() => addBenefit(subIdx)}
// //                                             className="text-xs text-cyan-600 hover:underline">+ Add Benefit</button>
// //                                     </div>
// //                                     {sub.benefits.map((ben, benIdx) => (
// //                                         <div key={benIdx} className="flex flex-col sm:flex-row gap-2 items-start">
// //                                             <input type="text" placeholder="Benefit Title"
// //                                                 value={ben.title}
// //                                                 onChange={(e) => handleBenefitChange(subIdx, benIdx, "title", e.target.value)}
// //                                                 className={inputCls} />
// //                                             <input type="text" placeholder="Benefit Caption"
// //                                                 value={ben.caption}
// //                                                 onChange={(e) => handleBenefitChange(subIdx, benIdx, "caption", e.target.value)}
// //                                                 className={inputCls} />
// //                                             {sub.benefits.length > 1 && (
// //                                                 <button type="button" onClick={() => removeBenefit(subIdx, benIdx)}
// //                                                     className="text-red-400 hover:text-red-600 text-sm shrink-0 mt-1 sm:mt-0">✕</button>
// //                                             )}
// //                                         </div>
// //                                     ))}
// //                                 </div>

// //                             </div>
// //                         )}
// //                     </div>
// //                 ))}
// //             </div>

// //             {/* ── Submit ── */}
// //             <Button
// //                 type="submit"
// //                 className="w-full bg-cyan-600 text-white hover:bg-cyan-700 py-2 rounded-lg transition font-semibold text-sm mt-1"
// //                 child={
// //                     loading ? (
// //                         <span className="flex items-center justify-center gap-2">
// //                             <Spinner size={4} color="white" />
// //                             {mode === "create" ? "Creating..." : "Updating..."}
// //                         </span>
// //                     ) : mode === "create" ? "Create Service" : "Edit Service"
// //                 }
// //                 title={mode === "create" ? "Creating Service" : "Editing Service"}
// //             />
// //         </form>
// //     );
// // };
























































// import { useState, useEffect } from "react";
// import { Button } from "../common/Button";
// import api from "../../services/api.js";
// import toast from "react-hot-toast";
// import { Spinner } from "../common/Spinner.jsx";

// const newBenefit = () => ({ title: "", caption: "" });

// const newSubCategory = () => ({
//   id: "",
//   title: "",
//   subtitle: "",
//   description: "",
//   about: "",
//   images: [null, null],
//   benefits: [newBenefit()],
//   whyTake: "",
// });

// const defaultForm = {
//   id: "",
//   title: "",
//   thumbnail: null,
//   subCategories: [],
// };

// const inputCls =
//   "border border-[#D1D1D1] bg-white px-3 py-2 rounded-lg text-sm text-[#454545] placeholder:text-[#B0B0B0] focus:outline-none focus:ring-2 focus:ring-[#171717]/10 focus:border-[#171717] w-full transition";

// const textareaCls =
//   "border border-[#D1D1D1] bg-white px-3 py-2 rounded-lg text-sm text-[#454545] placeholder:text-[#B0B0B0] focus:outline-none focus:ring-2 focus:ring-[#171717]/10 focus:border-[#171717] resize-none w-full transition";

// const getImagePreview = (image) => {
//   if (typeof image === "string") return image;
//   return image?.url || null;
// };

// const normalizeSubCategory = (sub = {}) => ({
//   ...newSubCategory(),
//   ...sub,
//   images: Array.isArray(sub?.images) && sub.images.length > 0 ? sub.images : [null, null],
//   benefits: Array.isArray(sub?.benefits) && sub.benefits.length > 0 ? sub.benefits : [newBenefit()],
// });

// export const ServiceForm = ({ mode, initialData, closeModal, refreshServices }) => {
//   const [preview, setPreview] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [openSubs, setOpenSubs] = useState([]);
//   const [formData, setFormData] = useState(defaultForm);
//   const [subImagePreviews, setSubImagePreviews] = useState([]);

//   useEffect(() => {
//     try {
//       if (mode === "edit" && initialData) {
//         const normalizedSubs = Array.isArray(initialData?.subCategories)
//           ? initialData.subCategories.map(normalizeSubCategory)
//           : [];

//         setFormData({
//           ...defaultForm,
//           ...initialData,
//           subCategories: normalizedSubs,
//         });

//         setPreview(getImagePreview(initialData?.thumbnail));
//         setOpenSubs(normalizedSubs.map((_, index) => index));
//         setSubImagePreviews(
//           normalizedSubs.map((sub) => sub.images.map((img) => getImagePreview(img)))
//         );
//       } else {
//         setFormData(defaultForm);
//         setPreview(null);
//         setOpenSubs([]);
//         setSubImagePreviews([]);
//       }
//     } catch (err) {
//       toast.error(err?.message || "Failed to load service data");
//     }
//   }, [mode, initialData]);

//   const toggleSub = (i) =>
//     setOpenSubs((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;

//     if (files?.[0]) {
//       setFormData((p) => ({ ...p, thumbnail: files[0] }));
//       setPreview(URL.createObjectURL(files[0]));
//       return;
//     }

//     setFormData((p) => ({ ...p, [name]: value }));
//   };

//   const handleSubChange = (subIdx, field, value) => {
//     setFormData((p) => {
//       const subs = [...(p?.subCategories || [])];
//       subs[subIdx] = { ...subs[subIdx], [field]: value };
//       return { ...p, subCategories: subs };
//     });
//   };

//   const handleImageChange = (subIdx, imgIdx, file) => {
//     setFormData((p) => {
//       const subs = [...(p?.subCategories || [])];
//       const imgs = [...(subs?.[subIdx]?.images || [])];
//       imgs[imgIdx] = file;
//       subs[subIdx] = { ...subs[subIdx], images: imgs };
//       return { ...p, subCategories: subs };
//     });

//     setSubImagePreviews((p) => {
//       const updated = p.map((row) => [...row]);
//       if (!updated[subIdx]) updated[subIdx] = [];
//       updated[subIdx][imgIdx] = file ? URL.createObjectURL(file) : null;
//       return updated;
//     });
//   };

//   const handleBenefitChange = (subIdx, benIdx, field, value) => {
//     setFormData((p) => {
//       const subs = [...(p?.subCategories || [])];
//       const bens = [...(subs?.[subIdx]?.benefits || [])];
//       bens[benIdx] = { ...bens[benIdx], [field]: value };
//       subs[subIdx] = { ...subs[subIdx], benefits: bens };
//       return { ...p, subCategories: subs };
//     });
//   };

//   const addSubCategory = () => {
//     const nextIndex = formData?.subCategories?.length || 0;
//     setFormData((p) => ({ ...p, subCategories: [...(p?.subCategories || []), newSubCategory()] }));
//     setSubImagePreviews((p) => [...p, [null, null]]);
//     setOpenSubs((p) => [...p, nextIndex]);
//   };

//   const removeSubCategory = (subIdx) => {
//     setFormData((p) => ({
//       ...p,
//       subCategories: (p?.subCategories || []).filter((_, i) => i !== subIdx),
//     }));
//     setSubImagePreviews((p) => p.filter((_, i) => i !== subIdx));
//     setOpenSubs((p) => p.filter((x) => x !== subIdx).map((x) => (x > subIdx ? x - 1 : x)));
//   };

//   const addImage = (subIdx) => {
//     setFormData((p) => {
//       const subs = [...(p?.subCategories || [])];
//       subs[subIdx] = { ...subs[subIdx], images: [...(subs?.[subIdx]?.images || []), null] };
//       return { ...p, subCategories: subs };
//     });
//     setSubImagePreviews((p) => {
//       const updated = p.map((row) => [...row]);
//       if (!updated[subIdx]) updated[subIdx] = [];
//       updated[subIdx].push(null);
//       return updated;
//     });
//   };

//   const removeImage = (subIdx, imgIdx) => {
//     setFormData((p) => {
//       const subs = [...(p?.subCategories || [])];
//       subs[subIdx] = {
//         ...subs[subIdx],
//         images: (subs?.[subIdx]?.images || []).filter((_, i) => i !== imgIdx),
//       };
//       return { ...p, subCategories: subs };
//     });
//     setSubImagePreviews((p) => {
//       const updated = p.map((row) => [...row]);
//       updated[subIdx] = (updated?.[subIdx] || []).filter((_, i) => i !== imgIdx);
//       return updated;
//     });
//   };

//   const addBenefit = (subIdx) => {
//     setFormData((p) => {
//       const subs = [...(p?.subCategories || [])];
//       subs[subIdx] = {
//         ...subs[subIdx],
//         benefits: [...(subs?.[subIdx]?.benefits || []), newBenefit()],
//       };
//       return { ...p, subCategories: subs };
//     });
//   };

//   const removeBenefit = (subIdx, benIdx) => {
//     setFormData((p) => {
//       const subs = [...(p?.subCategories || [])];
//       subs[subIdx] = {
//         ...subs[subIdx],
//         benefits: (subs?.[subIdx]?.benefits || []).filter((_, i) => i !== benIdx),
//       };
//       return { ...p, subCategories: subs };
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const dataToSend = new FormData();
//       dataToSend.append("id", formData?.id || "");
//       dataToSend.append("title", formData?.title || "");

//       if (formData?.thumbnail instanceof File) {
//         dataToSend.append("thumbnail", formData.thumbnail);
//       }

//       const subsMeta = (formData?.subCategories || []).map((sub) => ({
//         ...sub,
//         images: (sub?.images || []).map((img) => (img instanceof File ? "" : img || "")),
//       }));

//       dataToSend.append("subCategories", JSON.stringify(subsMeta));

//       (formData?.subCategories || []).forEach((sub, subIdx) => {
//         (sub?.images || []).forEach((img, imgIdx) => {
//           if (img instanceof File) {
//             dataToSend.append(`subImage_${subIdx}_${imgIdx}`, img);
//           }
//         });
//       });

//       if (mode === "create") {
//         const res = await api.post("/api/services", dataToSend);
//         toast.success(res?.data?.msg || "Service created");
//       } else {
//         const res = await api.put(`/api/services/${initialData?._id}`, dataToSend);
//         toast.success(res?.data?.msg || "Service updated");
//       }

//       refreshServices?.();
//       closeModal?.();
//     } catch (err) {
//       toast.error(err?.response?.data?.message || err?.message || "Failed to save service");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-h-[80vh] overflow-y-auto pr-1">
//       <div className="flex flex-col items-center gap-2">
//         <label htmlFor="thumbnailUpload" className="cursor-pointer group relative">
//           <div className="w-20 h-20 rounded-full border border-dashed border-[#B0B0B0] flex items-center justify-center overflow-hidden bg-[#F8F8FA] group-hover:border-[#171717] transition">
//             {preview ? (
//               <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-full" />
//             ) : (
//               <span className="text-xl text-[#B0B0B0]">Image</span>
//             )}
//           </div>
//           <span className="absolute bottom-0 right-0 bg-[#171717] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
//             +
//           </span>
//         </label>
//         <input
//           id="thumbnailUpload"
//           type="file"
//           name="thumbnail"
//           accept="image/*"
//           onChange={handleChange}
//           className="hidden"
//         />
//         <span className="text-xs text-[#888888]">Thumbnail</span>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//         <input
//           type="number"
//           name="id"
//           placeholder="Service ID"
//           value={formData?.id || ""}
//           onChange={handleChange}
//           required
//           className={inputCls}
//         />
//         <input
//           type="text"
//           name="title"
//           placeholder="Service Title"
//           value={formData?.title || ""}
//           onChange={handleChange}
//           required
//           className={inputCls}
//         />
//       </div>

//       <div className="flex flex-col gap-3">
//         <div className="flex items-center justify-between">
//           <h3 className="text-sm font-semibold text-[#171717]">Sub-Categories</h3>
//           <button
//             type="button"
//             onClick={addSubCategory}
//             className="text-xs bg-[#171717] hover:bg-[#3D3D3D] text-white px-3 py-1.5 rounded-lg transition font-medium"
//           >
//             Add Sub-Category
//           </button>
//         </div>

//         {(formData?.subCategories?.length || 0) === 0 && (
//           <p className="text-xs text-[#888888] text-center py-4 border border-dashed border-[#D1D1D1] rounded-lg bg-[#F8F8FA]">
//             No sub-categories yet. Add one to begin.
//           </p>
//         )}

//         {(formData?.subCategories || []).map((sub, subIdx) => (
//           <div key={subIdx} className="border border-[#D1D1D1] rounded-xl overflow-hidden bg-white">
//             <div
//               className="flex items-center justify-between bg-[#F8F8FA] px-3 py-2 cursor-pointer border-b border-[#D1D1D1]"
//               onClick={() => toggleSub(subIdx)}
//             >
//               <span className="text-sm font-medium text-[#171717] truncate">
//                 {sub?.title || `Sub-Category ${subIdx + 1}`}
//               </span>
//               <div className="flex items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     removeSubCategory(subIdx);
//                   }}
//                   className="text-xs text-[#888888] hover:text-red-600 transition"
//                 >
//                   Remove
//                 </button>
//                 <span className="text-[#888888] text-xs">{openSubs.includes(subIdx) ? "Up" : "Down"}</span>
//               </div>
//             </div>

//             {openSubs.includes(subIdx) && (
//               <div className="flex flex-col gap-3 p-3 bg-white">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                   <input
//                     type="text"
//                     placeholder="Sub-Category ID"
//                     value={sub?.id || ""}
//                     onChange={(e) => handleSubChange(subIdx, "id", e.target.value)}
//                     className={inputCls}
//                   />
//                   <input
//                     type="text"
//                     placeholder="Sub-Category Title"
//                     value={sub?.title || ""}
//                     onChange={(e) => handleSubChange(subIdx, "title", e.target.value)}
//                     required
//                     className={inputCls}
//                   />
//                 </div>

//                 <input
//                   type="text"
//                   placeholder="Subtitle"
//                   value={sub?.subtitle || ""}
//                   onChange={(e) => handleSubChange(subIdx, "subtitle", e.target.value)}
//                   className={inputCls}
//                 />

//                 <textarea
//                   placeholder="Description"
//                   rows={2}
//                   value={sub?.description || ""}
//                   onChange={(e) => handleSubChange(subIdx, "description", e.target.value)}
//                   required
//                   className={textareaCls}
//                 />

//                 <textarea
//                   placeholder="About"
//                   rows={3}
//                   value={sub?.about || ""}
//                   onChange={(e) => handleSubChange(subIdx, "about", e.target.value)}
//                   className={textareaCls}
//                 />

//                 <textarea
//                   placeholder="Why Take"
//                   rows={2}
//                   value={sub?.whyTake || ""}
//                   onChange={(e) => handleSubChange(subIdx, "whyTake", e.target.value)}
//                   className={textareaCls}
//                 />

//                 <div className="flex flex-col gap-2">
//                   <div className="flex items-center justify-between">
//                     <span className="text-xs font-semibold text-[#454545]">Images</span>
//                     <button
//                       type="button"
//                       onClick={() => addImage(subIdx)}
//                       className="text-xs text-[#171717] hover:underline"
//                     >
//                       Add Image
//                     </button>
//                   </div>
//                   <div className="flex flex-wrap gap-2">
//                     {(sub?.images || []).map((_, imgIdx) => {
//                       const previewUrl = subImagePreviews?.[subIdx]?.[imgIdx] || null;
//                       const inputId = `subImg_${subIdx}_${imgIdx}`;

//                       return (
//                         <div key={imgIdx} className="relative group">
//                           <label htmlFor={inputId} className="cursor-pointer block">
//                             <div className="w-16 h-16 rounded-lg border border-dashed border-[#B0B0B0] bg-[#F8F8FA] flex items-center justify-center overflow-hidden group-hover:border-[#171717] transition">
//                               {previewUrl ? (
//                                 <img
//                                   src={previewUrl}
//                                   alt={`img-${imgIdx}`}
//                                   className="w-full h-full object-cover rounded-lg"
//                                 />
//                               ) : (
//                                 <span className="text-xs text-[#888888]">Image</span>
//                               )}
//                             </div>
//                             <span className="absolute bottom-0 right-0 bg-[#171717] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
//                               +
//                             </span>
//                           </label>
//                           <input
//                             id={inputId}
//                             type="file"
//                             accept="image/*"
//                             onChange={(e) => handleImageChange(subIdx, imgIdx, e.target.files?.[0] || null)}
//                             className="hidden"
//                           />
//                           {(sub?.images?.length || 0) > 1 && (
//                             <button
//                               type="button"
//                               onClick={() => removeImage(subIdx, imgIdx)}
//                               className="absolute -top-1.5 -right-1.5 bg-[#171717] text-white rounded-full w-4 h-4 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
//                             >
//                               x
//                             </button>
//                           )}
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 <div className="flex flex-col gap-2">
//                   <div className="flex items-center justify-between">
//                     <span className="text-xs font-semibold text-[#454545]">Benefits</span>
//                     <button
//                       type="button"
//                       onClick={() => addBenefit(subIdx)}
//                       className="text-xs text-[#171717] hover:underline"
//                     >
//                       Add Benefit
//                     </button>
//                   </div>
//                   {(sub?.benefits || []).map((ben, benIdx) => (
//                     <div key={benIdx} className="flex flex-col sm:flex-row gap-2 items-start">
//                       <input
//                         type="text"
//                         placeholder="Benefit Title"
//                         value={ben?.title || ""}
//                         onChange={(e) => handleBenefitChange(subIdx, benIdx, "title", e.target.value)}
//                         className={inputCls}
//                       />
//                       <input
//                         type="text"
//                         placeholder="Benefit Caption"
//                         value={ben?.caption || ""}
//                         onChange={(e) => handleBenefitChange(subIdx, benIdx, "caption", e.target.value)}
//                         className={inputCls}
//                       />
//                       {(sub?.benefits?.length || 0) > 1 && (
//                         <button
//                           type="button"
//                           onClick={() => removeBenefit(subIdx, benIdx)}
//                           className="text-[#888888] hover:text-red-600 text-sm shrink-0 mt-1 sm:mt-2"
//                         >
//                           x
//                         </button>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       <Button
//         type="submit"
//         className="w-full bg-[#171717] text-white hover:bg-[#3D3D3D] py-2.5 rounded-lg transition font-semibold text-sm mt-1"
//         child={
//           loading ? (
//             <span className="flex items-center justify-center gap-2">
//               <Spinner size={4} color="white" />
//               {mode === "create" ? "Creating..." : "Updating..."}
//             </span>
//           ) : mode === "create" ? (
//             "Create Service"
//           ) : (
//             "Edit Service"
//           )
//         }
//         title={mode === "create" ? "Creating Service" : "Editing Service"}
//       />
//     </form>
//   );
// };




























































import { useState, useEffect } from "react";
import { Button } from "../common/Button";
import api from "../../services/api.js";
import toast from "react-hot-toast";
import { Spinner } from "../common/Spinner.jsx";
import { ChevronDown, ChevronUp, Image as ImageIcon, Plus, Trash2, X } from "lucide-react";
import ImageCropper from "../common/ImageCropper.jsx";

const newBenefit = () => ({ title: "", caption: "" });

const newSubCategory = () => ({
    id: "",
    title: "",
    subtitle: "",
    description: "",
    about: "",
    images: [null, null],
    benefits: [newBenefit()],
    whyTake: "",
});

const defaultForm = {
    id: "",
    title: "",
    thumbnail: null,
    subCategories: [],
};

const inputCls =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10";

const textareaCls =
    "w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10";

const getImagePreview = (image) => {
    if (typeof image === "string") return image;
    return image?.url || null;
};

const getImageMetaValue = (image) => {
    if (image instanceof File) return "";
    if (typeof image === "string") return image;
    return image?.url || "";
};

const getCroppedFile = (result) => (Array.isArray(result) ? result[0] : result);

const normalizeSubCategory = (sub = {}) => ({
    ...newSubCategory(),
    ...sub,
    images: Array.isArray(sub?.images) && sub.images.length > 0 ? sub.images : [null, null],
    benefits: Array.isArray(sub?.benefits) && sub.benefits.length > 0 ? sub.benefits : [newBenefit()],
});

export const ServiceForm = ({ mode, initialData, closeModal, refreshServices }) => {
    const [preview, setPreview] = useState(null);
    const [previewSaved, setPreviewSaved] = useState(false);
    const [loading, setLoading] = useState(false);
    const [openSubs, setOpenSubs] = useState([]);
    const [formData, setFormData] = useState(defaultForm);
    const [subImagePreviews, setSubImagePreviews] = useState([]);

    useEffect(() => {
        try {
            if (mode === "edit" && initialData) {
                const normalizedSubs = Array.isArray(initialData?.subCategories)
                    ? initialData.subCategories.map(normalizeSubCategory)
                    : [];

                setFormData({
                    ...defaultForm,
                    ...initialData,
                    subCategories: normalizedSubs,
                });

                setPreview(getImagePreview(initialData?.thumbnail));
                setPreviewSaved(Boolean(getImagePreview(initialData?.thumbnail)));
                setOpenSubs(normalizedSubs.map((_, index) => index));
                setSubImagePreviews(
                    normalizedSubs.map((sub) => sub.images.map((img) => getImagePreview(img)))
                );
            } else {
                setFormData(defaultForm);
                setPreview(null);
                setPreviewSaved(false);
                setOpenSubs([]);
                setSubImagePreviews([]);
            }
        } catch (err) {
            toast.error(err?.message || "Failed to load service data");
        }
    }, [mode, initialData]);

    const toggleSub = (i) =>
        setOpenSubs((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((p) => ({ ...p, [name]: value }));
    };

    const handleThumbnailCrop = (result) => {
        const file = getCroppedFile(result);
        if (!file) return;

        if (preview && !previewSaved) URL.revokeObjectURL(preview);

        setFormData((p) => ({ ...p, thumbnail: file }));
        setPreview(URL.createObjectURL(file));
        setPreviewSaved(false);
    };

    const handleSubChange = (subIdx, field, value) => {
        setFormData((p) => {
            const subs = [...(p?.subCategories || [])];
            subs[subIdx] = { ...subs[subIdx], [field]: value };
            return { ...p, subCategories: subs };
        });
    };

    const handleImageChange = (subIdx, imgIdx, result) => {
        const file = getCroppedFile(result);
        if (!file) return;

        setFormData((p) => {
            const subs = [...(p?.subCategories || [])];
            const imgs = [...(subs?.[subIdx]?.images || [])];
            imgs[imgIdx] = file;
            subs[subIdx] = { ...subs[subIdx], images: imgs };
            return { ...p, subCategories: subs };
        });

        setSubImagePreviews((p) => {
            const updated = p.map((row) => [...row]);
            if (!updated[subIdx]) updated[subIdx] = [];
            updated[subIdx][imgIdx] = file ? URL.createObjectURL(file) : null;
            return updated;
        });
    };

    const handleBenefitChange = (subIdx, benIdx, field, value) => {
        setFormData((p) => {
            const subs = [...(p?.subCategories || [])];
            const bens = [...(subs?.[subIdx]?.benefits || [])];
            bens[benIdx] = { ...bens[benIdx], [field]: value };
            subs[subIdx] = { ...subs[subIdx], benefits: bens };
            return { ...p, subCategories: subs };
        });
    };

    const addSubCategory = () => {
        const nextIndex = formData?.subCategories?.length || 0;
        setFormData((p) => ({ ...p, subCategories: [...(p?.subCategories || []), newSubCategory()] }));
        setSubImagePreviews((p) => [...p, [null, null]]);
        setOpenSubs((p) => [...p, nextIndex]);
    };

    const removeSubCategory = (subIdx) => {
        setFormData((p) => ({
            ...p,
            subCategories: (p?.subCategories || []).filter((_, i) => i !== subIdx),
        }));
        setSubImagePreviews((p) => p.filter((_, i) => i !== subIdx));
        setOpenSubs((p) => p.filter((x) => x !== subIdx).map((x) => (x > subIdx ? x - 1 : x)));
    };

    const addImage = (subIdx) => {
        setFormData((p) => {
            const subs = [...(p?.subCategories || [])];
            subs[subIdx] = { ...subs[subIdx], images: [...(subs?.[subIdx]?.images || []), null] };
            return { ...p, subCategories: subs };
        });
        setSubImagePreviews((p) => {
            const updated = p.map((row) => [...row]);
            if (!updated[subIdx]) updated[subIdx] = [];
            updated[subIdx].push(null);
            return updated;
        });
    };

    const removeImage = (subIdx, imgIdx) => {
        setFormData((p) => {
            const subs = [...(p?.subCategories || [])];
            subs[subIdx] = {
                ...subs[subIdx],
                images: (subs?.[subIdx]?.images || []).filter((_, i) => i !== imgIdx),
            };
            return { ...p, subCategories: subs };
        });
        setSubImagePreviews((p) => {
            const updated = p.map((row) => [...row]);
            updated[subIdx] = (updated?.[subIdx] || []).filter((_, i) => i !== imgIdx);
            return updated;
        });
    };

    const addBenefit = (subIdx) => {
        setFormData((p) => {
            const subs = [...(p?.subCategories || [])];
            subs[subIdx] = {
                ...subs[subIdx],
                benefits: [...(subs?.[subIdx]?.benefits || []), newBenefit()],
            };
            return { ...p, subCategories: subs };
        });
    };

    const removeBenefit = (subIdx, benIdx) => {
        setFormData((p) => {
            const subs = [...(p?.subCategories || [])];
            subs[subIdx] = {
                ...subs[subIdx],
                benefits: (subs?.[subIdx]?.benefits || []).filter((_, i) => i !== benIdx),
            };
            return { ...p, subCategories: subs };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const dataToSend = new FormData();
            dataToSend.append("id", formData?.id || "");
            dataToSend.append("title", formData?.title || "");

            if (formData?.thumbnail instanceof File) {
                dataToSend.append("thumbnail", formData.thumbnail);
            }

            const subsMeta = (formData?.subCategories || []).map((sub) => ({
                ...sub,
                images: (sub?.images || []).map(getImageMetaValue),
            }));

            dataToSend.append("subCategories", JSON.stringify(subsMeta));

            (formData?.subCategories || []).forEach((sub, subIdx) => {
                (sub?.images || []).forEach((img, imgIdx) => {
                    if (img instanceof File) {
                        dataToSend.append(`subImage_${subIdx}_${imgIdx}`, img);
                    }
                });
            });

            if (mode === "create") {
                const res = await api.post("/api/services", dataToSend);
                toast.success(res?.data?.msg || "Service created");
            } else {
                const res = await api.put(`/api/services/${initialData?._id}`, dataToSend);
                toast.success(res?.data?.msg || "Service updated");
            }

            refreshServices?.();
            closeModal?.();
        } catch (err) {
            toast.error(err?.response?.data?.message || err?.message || "Failed to save service");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="h-full overflow-y-auto max-h-[80vh]">
            <div className="space-y-5">
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                    <div className="flex flex-col items-center gap-4">
                        <ImageCropper
                            accept="image/*"
                            aspectRatio={2}
                            cropShape="rect"
                            showPreview={false}
                            onChange={handleThumbnailCrop}
                        >
                            <div className="group relative cursor-pointer">
                                <div className="flex h-32 w-64 items-center justify-center overflow-visible  rounded-xl border border-dashed border-gray-300 bg-white transition group-hover:border-gray-900">
                                    {preview ? (
                                        <img src={preview} alt="Preview" className="h-full w-full object-cover" />
                                    ) : (
                                        <ImageIcon size={24} className="text-gray-300" />
                                    )}
                                </div>
                                <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-white shadow-sm">
                                    <Plus size={14} />
                                </span>
                            </div>
                        </ImageCropper>
                        <div className="text-center">
                            <p className="text-sm font-medium text-gray-900">Thumbnail</p>
                            <p className="mt-1 text-xs text-gray-500">Upload a square image for best results.</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                        type="number"
                        name="id"
                        placeholder="Service ID"
                        value={formData?.id || ""}
                        onChange={handleChange}
                        required
                        className={inputCls}
                    />
                    <input
                        type="text"
                        name="title"
                        placeholder="Service Title"
                        value={formData?.title || ""}
                        onChange={handleChange}
                        required
                        className={inputCls}
                    />
                </div>

                <div className="space-y-3">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-sm font-semibold text-gray-900">Sub-Categories</h3>
                            <p className="mt-1 text-xs text-gray-500">Add nested service pages, images, and benefits.</p>
                        </div>
                        <button
                            type="button"
                            onClick={addSubCategory}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-3 py-2 text-xs font-medium text-white transition hover:bg-gray-700"
                        >
                            <Plus size={13} /> Add Sub-Category
                        </button>
                    </div>

                    {(formData?.subCategories?.length || 0) === 0 && (
                        <p className="rounded-xl border border-dashed border-gray-200 bg-gray-50 px-4 py-5 text-center text-xs text-gray-500">
                            No sub-categories yet. Add one to begin.
                        </p>
                    )}

                    {(formData?.subCategories || []).map((sub, subIdx) => (
                        <div key={subIdx} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                            <div
                                className="flex cursor-pointer items-center justify-between gap-3 border-b border-gray-200 bg-gray-50 px-4 py-3"
                                onClick={() => toggleSub(subIdx)}
                            >
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-gray-900">
                                        {sub?.title || `Sub-Category ${subIdx + 1}`}
                                    </p>
                                    <p className="mt-0.5 text-xs text-gray-500">
                                        {(sub?.benefits?.length || 0)} benefits | {(sub?.images?.length || 0)} images
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeSubCategory(subIdx);
                                        }}
                                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                                        title="Remove sub-category"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                    <span className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500">
                                        {openSubs.includes(subIdx) ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                    </span>
                                </div>
                            </div>

                            {openSubs.includes(subIdx) && (
                                <div className="space-y-4 p-4">
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        <input
                                            type="text"
                                            placeholder="Sub-Category ID"
                                            value={sub?.id || ""}
                                            onChange={(e) => handleSubChange(subIdx, "id", e.target.value)}
                                            className={inputCls}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Sub-Category Title"
                                            value={sub?.title || ""}
                                            onChange={(e) => handleSubChange(subIdx, "title", e.target.value)}
                                            required
                                            className={inputCls}
                                        />
                                    </div>

                                    <input
                                        type="text"
                                        placeholder="Subtitle"
                                        value={sub?.subtitle || ""}
                                        onChange={(e) => handleSubChange(subIdx, "subtitle", e.target.value)}
                                        className={inputCls}
                                    />

                                    <textarea
                                        placeholder="Description"
                                        rows={2}
                                        value={sub?.description || ""}
                                        onChange={(e) => handleSubChange(subIdx, "description", e.target.value)}
                                        required
                                        className={textareaCls}
                                    />

                                    <textarea
                                        placeholder="About"
                                        rows={3}
                                        value={sub?.about || ""}
                                        onChange={(e) => handleSubChange(subIdx, "about", e.target.value)}
                                        className={textareaCls}
                                    />

                                    <textarea
                                        placeholder="Why Take"
                                        rows={2}
                                        value={sub?.whyTake || ""}
                                        onChange={(e) => handleSubChange(subIdx, "whyTake", e.target.value)}
                                        className={textareaCls}
                                    />

                                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Images</span>
                                            <button
                                                type="button"
                                                onClick={() => addImage(subIdx)}
                                                className="inline-flex items-center gap-1 text-xs font-medium text-gray-900 hover:underline"
                                            >
                                                <Plus size={12} /> Add Image
                                            </button>
                                        </div>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {(sub?.images || []).map((_, imgIdx) => {
                                                const previewUrl = subImagePreviews?.[subIdx]?.[imgIdx] || null;
                                                return (
                                                    <div key={imgIdx} className="relative group">
                                                        <ImageCropper
                                                            accept="image/*"
                                                            aspectRatio={2}
                                                            cropShape="rect"
                                                            showPreview={false}
                                                            onChange={(result) => handleImageChange(subIdx, imgIdx, result)}
                                                        >
                                                            <div className="cursor-pointer">
                                                                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg border border-dashed border-gray-300 bg-white transition group-hover:border-gray-900">
                                                                    {previewUrl ? (
                                                                        <img
                                                                            src={previewUrl}
                                                                            alt={`img-${imgIdx}`}
                                                                            className="h-full w-full rounded-lg object-cover"
                                                                        />
                                                                    ) : (
                                                                        <ImageIcon size={20} className="text-gray-300" />
                                                                    )}
                                                                </div>
                                                                <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-white shadow-sm">
                                                                    <Plus size={11} />
                                                                </span>
                                                            </div>
                                                        </ImageCropper>
                                                        {(sub?.images?.length || 0) > 1 && (
                                                            <button
                                                                type="button"
                                                                onClick={() => removeImage(subIdx, imgIdx)}
                                                                className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-white opacity-0 transition group-hover:opacity-100"
                                                            >
                                                                <X size={11} />
                                                            </button>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Benefits</span>
                                            <button
                                                type="button"
                                                onClick={() => addBenefit(subIdx)}
                                                className="inline-flex items-center gap-1 text-xs font-medium text-gray-900 hover:underline"
                                            >
                                                <Plus size={12} /> Add Benefit
                                            </button>
                                        </div>
                                        <div className="mt-3 space-y-2">
                                            {(sub?.benefits || []).map((ben, benIdx) => (
                                                <div key={benIdx} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
                                                    <input
                                                        type="text"
                                                        placeholder="Benefit Title"
                                                        value={ben?.title || ""}
                                                        onChange={(e) => handleBenefitChange(subIdx, benIdx, "title", e.target.value)}
                                                        className={inputCls}
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Benefit Caption"
                                                        value={ben?.caption || ""}
                                                        onChange={(e) => handleBenefitChange(subIdx, benIdx, "caption", e.target.value)}
                                                        className={inputCls}
                                                    />
                                                    {(sub?.benefits?.length || 0) > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => removeBenefit(subIdx, benIdx)}
                                                            className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                                                            title="Remove benefit"
                                                        >
                                                            <X size={15} />
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <Button
                    type="submit"
                    className="mt-1 w-full rounded-lg bg-gray-900 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:opacity-60"
                    child={
                        loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <Spinner size={4} color="white" />
                                {mode === "create" ? "Creating..." : "Updating..."}
                            </span>
                        ) : mode === "create" ? (
                            "Create Service"
                        ) : (
                            "Edit Service"
                        )
                    }
                    title={mode === "create" ? "Creating Service" : "Editing Service"}
                />
            </div>
        </form>
    );
};
