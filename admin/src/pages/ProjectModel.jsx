





// import { useState, useEffect } from "react";
// import {
//     Info, Star, Send, Trash2, Plus,
//     Hash, AlignLeft, Tag, Link,
//     Folder, ImageIcon, Images
// } from 'lucide-react';
// import api from "../services/api.js";
// import ImageCropper from "../components/common/ImageCropper";
// import { useNavigate, useParams } from "react-router-dom";

// const font = 'Instrument Sans, sans-serif';

// /* ─── Reusable components ────────────────────────────────────────────── */

// const Label = ({ children }) => (
//     <p style={{
//         fontSize: '11px', fontWeight: 500, color: '#888888',
//         textTransform: 'uppercase', letterSpacing: '0.08em',
//         marginBottom: '6px', fontFamily: font
//     }}>
//         {children}
//     </p>
// );

// const Field = ({ icon: Icon, children }) => (
//     <div style={{ position: 'relative' }}>
//         {Icon && (
//             <Icon size={14} style={{
//                 position: 'absolute', left: '12px', top: '50%',
//                 transform: 'translateY(-50%)', color: '#B0B0B0', pointerEvents: 'none'
//             }} />
//         )}
//         {children}
//     </div>
// );

// const inputStyle = (hasIcon = true) => ({
//     width: '100%',
//     padding: hasIcon ? '9px 12px 9px 36px' : '9px 12px',
//     fontSize: '13px',
//     border: '1px solid #D1D1D1',
//     borderRadius: '8px',
//     color: '#454545',
//     backgroundColor: '#FFFFFF',
//     fontFamily: font,
//     outline: 'none',
//     boxSizing: 'border-box',
//     transition: 'border-color 0.15s ease'
// });

// const focusInput = e => e.target.style.borderColor = '#888888';
// const blurInput = e => e.target.style.borderColor = '#D1D1D1';

// const SectionCard = ({ icon: Icon, title, children }) => (
//     <div style={{
//         backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1',
//         borderRadius: '0.75rem', overflow: 'hidden'
//     }}>
//         <div style={{
//             padding: '14px 20px', borderBottom: '1px solid #D1D1D1',
//             backgroundColor: '#F8F8FA', display: 'flex', alignItems: 'center', gap: '8px'
//         }}>
//             <Icon size={14} style={{ color: '#888888' }} />
//             <span style={{
//                 fontSize: '11px', fontWeight: 500, color: '#888888',
//                 textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: font
//             }}>
//                 {title}
//             </span>
//         </div>
//         <div style={{ padding: '20px' }}>
//             {children}
//         </div>
//     </div>
// );

// /* ─── Main Component ─────────────────────────────────────────────────── */

// /**
//  * Props:
//  *  operation   — "create" | "update"   (default: "create")
//  *  toUpdateID  — MongoDB _id string    (required when operation === "update")
//  */
// const ProjectCreate = () => {
//     // { operation = "create", toUpdateID }
//     let param = useParams()
//     let navigate = useNavigate()
//     let toUpdateID = param.id

//     const isUpdate = toUpdateID != "0"

//     const emptyForm = {
//         id: "", name: "", description: "",
//         category: "", href: "",
//         Features: [{ title: "", caption: "", image: "" }],
//     };

//     const [Form, setForm] = useState(emptyForm);
//     const [loading, setLoading] = useState(false);   // for fetch on update
//     const [submitting, setSubmitting] = useState(null); // null | "saving" | "done" | "error"

//     /* thumbnail — { file, preview } | null
//        On update it can also hold an existing URL string (no file yet) */
//     const [thumbnail, setThumbnail] = useState(null);
//     const [thumbnailPreview, setThumbnailPreview] = useState(null);
//     /* when update: keep track of the original cloudinary publicId */
//     const [thumbnailIsExisting, setThumbnailIsExisting] = useState(false);

//     /* screenshots — array of:
//          { type:"existing", url, publicId }   ← already on server
//          { type:"new",      file, preview }   ← just picked by user   */
//     const [screenshots, setScreenshots] = useState([]);

//     const [hoveredBtn, setHoveredBtn] = useState(null);

//     /* ── fetch project for update ── */
//     useEffect(() => {
//         if (!isUpdate || !toUpdateID) return;

//         const fetchProject = async () => {
//             setLoading(true);
//             try {
//                 const { data } = await api.get(`/api/projects/${toUpdateID}`);
//                 if (data.success) {
//                     navigate("/projects")
//                     const p = data.data;
//                     setForm({
//                         id: p.id ?? "",
//                         name: p.name ?? "",
//                         description: p.description ?? "",
//                         category: p.category ?? "",
//                         href: p.href ?? "",
//                         Features: p.Features?.length
//                             ? p.Features
//                             : [{ title: "", caption: "", image: "" }],
//                     });

//                     if (p.thumbnail?.url) {
//                         setThumbnailPreview(p.thumbnail.url);
//                         setThumbnailIsExisting(true);
//                     }

//                     if (p.screenshots?.length) {
//                         setScreenshots(
//                             p.screenshots.map(ss => ({
//                                 type: "existing",
//                                 url: ss.url,
//                                 publicId: ss.publicId,
//                                 preview: ss.url,
//                             }))
//                         );
//                     }
//                 }
//             } catch (err) {
//                 console.error("Failed to fetch project:", err);
//                 alert("Could not load project data.");
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchProject();
//     }, [isUpdate, toUpdateID]);

//     /* ── basic field handler ── */
//     const handleChange = (e) => setForm({ ...Form, [e.target.name]: e.target.value });

//     /* ── thumbnail via ImageCropper ── */
//     const handleThumbnailChange = (result) => {
//         const file = Array.isArray(result) ? result[0] : result;
//         if (!file) return;
//         if (thumbnailPreview && !thumbnailIsExisting) URL.revokeObjectURL(thumbnailPreview);
//         setThumbnail(file);
//         setThumbnailPreview(URL.createObjectURL(file));
//         setThumbnailIsExisting(false);
//     };

//     const removeThumbnail = () => {
//         if (thumbnailPreview && !thumbnailIsExisting) URL.revokeObjectURL(thumbnailPreview);
//         setThumbnail(null);
//         setThumbnailPreview(null);
//         setThumbnailIsExisting(false);
//     };

//     /* ── screenshots via ImageCropper ── */
//     const handleScreenshotChange = (result) => {
//         const file = Array.isArray(result) ? result[0] : result;
//         if (!file) return;
//         const preview = URL.createObjectURL(file);
//         setScreenshots(prev => [...prev, { type: "new", file, preview }]);
//     };

//     const removeScreenshot = (idx) => {
//         setScreenshots(prev => {
//             const item = prev[idx];
//             if (item.type === "new") URL.revokeObjectURL(item.preview);
//             return prev.filter((_, i) => i !== idx);
//         });
//     };

//     /* ── features ── */
//     const handleFeatureChange = (idx, field, value) => {
//         const updated = [...Form.Features];
//         updated[idx][field] = value;
//         setForm({ ...Form, Features: updated });
//     };
//     const addFeature = () => setForm({ ...Form, Features: [...Form.Features, { title: "", caption: "", image: "" }] });
//     const removeFeature = (idx) => setForm({ ...Form, Features: Form.Features.filter((_, i) => i !== idx) });

//     /* ── reset ── */
//     const resetAll = () => {
//         setForm(emptyForm);
//         if (thumbnailPreview && !thumbnailIsExisting) URL.revokeObjectURL(thumbnailPreview);
//         setThumbnail(null);
//         setThumbnailPreview(null);
//         setThumbnailIsExisting(false);
//         screenshots.forEach(ss => { if (ss.type === "new") URL.revokeObjectURL(ss.preview); });
//         setScreenshots([]);
//     };

//     /* ── submit ── */
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setSubmitting("saving");
//         try {
//             const formData = new FormData();
//             formData.append("id", Form.id);
//             formData.append("name", Form.name);
//             formData.append("category", Form.category);
//             formData.append("href", Form.href);
//             formData.append("description", Form.description);
//             formData.append("Features", JSON.stringify(Form.Features));

//             /* thumbnail */
//             if (thumbnail) {
//                 /* new file picked */
//                 formData.append("image", thumbnail);
//             }
//             /* if thumbnailIsExisting and no new file → backend keeps it untouched */

//             /* screenshots */
//             const existingScreenshots = screenshots
//                 .filter(ss => ss.type === "existing")
//                 .map(({ url, publicId }) => ({ url, publicId }));

//             if (isUpdate) {
//                 /* tell backend which existing ones to keep */
//                 formData.append("existingScreenshots", JSON.stringify(existingScreenshots));
//             }

//             screenshots
//                 .filter(ss => ss.type === "new")
//                 .forEach(({ file }) => formData.append("screenshots", file));

//             let response;
//             if (isUpdate) {
//                 response = await api.put(`/api/projects/update/${toUpdateID}`, formData);
//             } else {
//                 response = await api.post("/api/projects/add", formData);
//             }

//             const { data } = response;
//             if (data.success) {
//                 navigate("/projects")
//                 setSubmitting("done");
//                 alert(isUpdate ? "Project updated successfully" : "Project saved successfully");
//                 if (!isUpdate) resetAll();
//                 setSubmitting(null);
//             } else {
//                 throw new Error(data.message || "Unknown error");
//             }
//         } catch (error) {
//             console.error(error);
//             setSubmitting("error");
//             alert(error?.response?.data?.message || error.message || "Something went wrong");
//             setSubmitting(null);
//         }
//     };

//     /* ── ghost button style helper ── */
//     const ghostBtn = (key) => ({
//         display: 'inline-flex', alignItems: 'center', gap: '6px',
//         padding: '8px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
//         cursor: 'pointer', transition: 'all 0.15s ease', alignSelf: 'flex-start',
//         fontFamily: font,
//         backgroundColor: hoveredBtn === key ? '#171717' : '#F8F8FA',
//         color: hoveredBtn === key ? '#FFFFFF' : '#454545',
//         border: hoveredBtn === key ? '1px solid #171717' : '1px solid #D1D1D1',
//     });

//     /* ── loading state ── */
//     if (loading) {
//         return (
//             <div style={{
//                 width: '100%', minHeight: '100vh', backgroundColor: '#F8F8FA',
//                 display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: font
//             }}>
//                 <p style={{ color: '#888888', fontSize: '14px' }}>Loading project…</p>
//             </div>
//         );
//     }

//     /* ── render ── */
//     return (
//         <div style={{ width: "100%", backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: font }}>
//             <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

//                 {/* Header */}
//                 <div style={{ borderBottom: '1px solid #D1D1D1', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
//                     <p style={{ fontSize: '12px', color: '#888888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
//                         Forms / Projects
//                     </p>
//                     <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500, color: '#171717', letterSpacing: '-0.04em', margin: 0 }}>
//                         {isUpdate ? "Update Project" : "Create Project"}
//                     </h1>
//                 </div>

//                 <form onSubmit={handleSubmit}>
//                     <div className="space-y-5">

//                         {/* ── 1. THUMBNAIL ─────────────────────────────────── */}
//                         <SectionCard icon={ImageIcon} title="Thumbnail">
//                             {thumbnailPreview ? (
//                                 <div style={{ position: 'relative', width: '100%', aspectRatio: '2 / 1', borderRadius: '10px', overflow: 'hidden', border: '1px solid #D1D1D1' }}>
//                                     <img
//                                         src={thumbnailPreview}
//                                         alt="Thumbnail"
//                                         style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
//                                     />
//                                     <button
//                                         type="button"
//                                         onClick={removeThumbnail}
//                                         onMouseEnter={() => setHoveredBtn('rm-thumb')}
//                                         onMouseLeave={() => setHoveredBtn(null)}
//                                         style={{
//                                             position: 'absolute', top: '10px', right: '10px',
//                                             width: '28px', height: '28px', borderRadius: '50%',
//                                             border: 'none', cursor: 'pointer',
//                                             display: 'flex', alignItems: 'center', justifyContent: 'center',
//                                             backgroundColor: hoveredBtn === 'rm-thumb' ? 'rgba(0,0,0,0.85)' : 'rgba(0,0,0,0.55)',
//                                             color: '#FFFFFF', transition: 'background-color 0.15s',
//                                         }}
//                                     >
//                                         <Trash2 size={12} />
//                                     </button>

//                                     {/* "Replace" option — clicking opens ImageCropper again */}
//                                     <ImageCropper
//                                         accept="image/*"
//                                         aspectRatio={2}
//                                         cropShape="rect"
//                                         showPreview={false}
//                                         onChange={handleThumbnailChange}
//                                     >
//                                         <button
//                                             type="button"
//                                             onMouseEnter={() => setHoveredBtn('replace-thumb')}
//                                             onMouseLeave={() => setHoveredBtn(null)}
//                                             style={{
//                                                 position: 'absolute', top: '10px', right: '48px',
//                                                 padding: '4px 10px', borderRadius: '5px',
//                                                 border: 'none', cursor: 'pointer', fontSize: '11px',
//                                                 fontFamily: font, fontWeight: 500,
//                                                 backgroundColor: hoveredBtn === 'replace-thumb' ? 'rgba(0,0,0,0.85)' : 'rgba(0,0,0,0.55)',
//                                                 color: '#FFFFFF', transition: 'background-color 0.15s',
//                                             }}
//                                         >
//                                             Replace
//                                         </button>
//                                     </ImageCropper>
//                                 </div>
//                             ) : (
//                                 <ImageCropper
//                                     accept="image/*"
//                                     aspectRatio={2}
//                                     cropShape="rect"
//                                     showPreview={false}
//                                     onChange={handleThumbnailChange}
//                                 >
//                                     <div
//                                         style={{
//                                             width: '100%', aspectRatio: '2 / 1',
//                                             display: 'flex', flexDirection: 'column',
//                                             alignItems: 'center', justifyContent: 'center', gap: '10px',
//                                             cursor: 'pointer', backgroundColor: '#F8F8FA',
//                                             border: '1px dashed #D1D1D1', borderRadius: '10px',
//                                             transition: 'background-color 0.15s',
//                                         }}
//                                         onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F0F0F2'}
//                                         onMouseLeave={e => e.currentTarget.style.backgroundColor = '#F8F8FA'}
//                                     >
//                                         <div style={{
//                                             width: '44px', height: '44px', borderRadius: '50%',
//                                             backgroundColor: '#EBEBED', border: '1px solid #D1D1D1',
//                                             display: 'flex', alignItems: 'center', justifyContent: 'center',
//                                         }}>
//                                             <ImageIcon size={18} style={{ color: '#888888' }} />
//                                         </div>
//                                         <div style={{ textAlign: 'center' }}>
//                                             <p style={{ fontSize: '13px', fontWeight: 500, color: '#454545', margin: '0 0 3px', fontFamily: font }}>
//                                                 Upload Thumbnail
//                                             </p>
//                                             <p style={{ fontSize: '11px', color: '#888888', margin: 0, fontFamily: font }}>
//                                                 2:1 ratio recommended
//                                             </p>
//                                         </div>
//                                     </div>
//                                 </ImageCropper>
//                             )}
//                         </SectionCard>

//                         {/* ── 2. SCREENSHOTS ───────────────────────────────── */}
//                         <SectionCard icon={Images} title="Screenshots">
//                             {screenshots.length > 0 && (
//                                 <div style={{
//                                     display: 'grid',
//                                     gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
//                                     gap: '8px', marginBottom: '12px'
//                                 }}>
//                                     {screenshots.map((ss, idx) => (
//                                         <div key={idx} style={{
//                                             position: 'relative', borderRadius: '8px',
//                                             overflow: 'hidden', aspectRatio: '2 / 1',
//                                             border: '1px solid #D1D1D1', backgroundColor: '#F8F8FA'
//                                         }}>
//                                             <img
//                                                 src={ss.preview}
//                                                 alt={`Screenshot ${idx + 1}`}
//                                                 style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
//                                             />
//                                             {/* badge for existing vs new */}
//                                             <span style={{
//                                                 position: 'absolute', bottom: '4px', left: '4px',
//                                                 fontSize: '9px', fontWeight: 600, textTransform: 'uppercase',
//                                                 letterSpacing: '0.06em', fontFamily: font,
//                                                 padding: '2px 5px', borderRadius: '3px',
//                                                 backgroundColor: ss.type === "existing" ? 'rgba(0,0,0,0.45)' : 'rgba(22,163,74,0.85)',
//                                                 color: '#FFFFFF',
//                                             }}>
//                                                 {ss.type === "existing" ? "saved" : "new"}
//                                             </span>
//                                             <button
//                                                 type="button"
//                                                 onClick={() => removeScreenshot(idx)}
//                                                 onMouseEnter={() => setHoveredBtn(`rm-ss-${idx}`)}
//                                                 onMouseLeave={() => setHoveredBtn(null)}
//                                                 style={{
//                                                     position: 'absolute', top: '4px', right: '4px',
//                                                     width: '20px', height: '20px', borderRadius: '50%',
//                                                     border: 'none', cursor: 'pointer',
//                                                     display: 'flex', alignItems: 'center', justifyContent: 'center',
//                                                     backgroundColor: hoveredBtn === `rm-ss-${idx}` ? 'rgba(0,0,0,0.85)' : 'rgba(0,0,0,0.55)',
//                                                     color: '#FFFFFF', transition: 'background-color 0.15s',
//                                                 }}
//                                             >
//                                                 <Trash2 size={9} />
//                                             </button>
//                                         </div>
//                                     ))}
//                                 </div>
//                             )}

//                             <ImageCropper
//                                 accept="image/*"
//                                 aspectRatio={2}
//                                 cropShape="rect"
//                                 showPreview={false}
//                                 onChange={handleScreenshotChange}
//                             >
//                                 <button
//                                     type="button"
//                                     onMouseEnter={() => setHoveredBtn('addss')}
//                                     onMouseLeave={() => setHoveredBtn(null)}
//                                     style={ghostBtn('addss')}
//                                 >
//                                     <Plus size={13} /> Add Screenshot
//                                 </button>
//                             </ImageCropper>
//                             <p style={{ fontSize: '11px', color: '#888888', marginTop: '8px', fontFamily: font }}>
//                                 Add one at a time · each opens the cropper · 2:1 ratio
//                             </p>
//                         </SectionCard>

//                         {/* ── 3. BASIC INFO ────────────────────────────────── */}
//                         <SectionCard icon={Info} title="Basic Information">
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//                                 <div>
//                                     <Label>ID</Label>
//                                     <Field icon={Hash}>
//                                         <input name="id" placeholder="project-id" value={Form.id} onChange={handleChange} required
//                                             style={inputStyle()} onFocus={focusInput} onBlur={blurInput} />
//                                     </Field>
//                                 </div>

//                                 <div>
//                                     <Label>Name</Label>
//                                     <Field icon={Folder}>
//                                         <input name="name" placeholder="Name of Platform" value={Form.name} onChange={handleChange} required
//                                             style={inputStyle()} onFocus={focusInput} onBlur={blurInput} />
//                                     </Field>
//                                 </div>

//                                 <div>
//                                     <Label>Category</Label>
//                                     <Field icon={Tag}>
//                                         <input name="category" placeholder="Web / Mobile App" value={Form.category} onChange={handleChange}
//                                             style={inputStyle()} onFocus={focusInput} onBlur={blurInput} />
//                                     </Field>
//                                 </div>

//                                 <div>
//                                     <Label>URL (href)</Label>
//                                     <Field icon={Link}>
//                                         <input name="href" placeholder="https://..." value={Form.href} onChange={handleChange}
//                                             style={inputStyle()} onFocus={focusInput} onBlur={blurInput} />
//                                     </Field>
//                                 </div>

//                                 <div className="md:col-span-2">
//                                     <Label>Description</Label>
//                                     <div style={{ position: 'relative' }}>
//                                         <AlignLeft size={14} style={{ position: 'absolute', left: '12px', top: '10px', color: '#B0B0B0', pointerEvents: 'none' }} />
//                                         <textarea
//                                             name="description"
//                                             placeholder="Overview of the project..."
//                                             value={Form.description}
//                                             onChange={handleChange}
//                                             rows={3}
//                                             style={{ ...inputStyle(), paddingTop: '9px', resize: 'vertical' }}
//                                             onFocus={focusInput} onBlur={blurInput}
//                                         />
//                                     </div>
//                                 </div>
//                             </div>
//                         </SectionCard>

//                         {/* ── 4. FEATURES ──────────────────────────────────── */}
//                         <SectionCard icon={Star} title="Features">
//                             <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//                                 {Form.Features.map((feat, idx) => (
//                                     <div key={idx} style={{ border: '1px solid #D1D1D1', borderRadius: '8px', padding: '16px', backgroundColor: '#F8F8FA' }}>

//                                         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
//                                             <span style={{ fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
//                                                 Feature {idx + 1}
//                                             </span>
//                                             {Form.Features.length > 1 && (
//                                                 <button
//                                                     type="button"
//                                                     onClick={() => removeFeature(idx)}
//                                                     onMouseEnter={() => setHoveredBtn(`rf-${idx}`)}
//                                                     onMouseLeave={() => setHoveredBtn(null)}
//                                                     style={{
//                                                         display: 'flex', alignItems: 'center', gap: '4px',
//                                                         padding: '4px 10px', borderRadius: '5px', fontSize: '12px',
//                                                         cursor: 'pointer', transition: 'all 0.15s ease', fontFamily: font,
//                                                         backgroundColor: hoveredBtn === `rf-${idx}` ? '#171717' : '#FFFFFF',
//                                                         color: hoveredBtn === `rf-${idx}` ? '#FFFFFF' : '#888888',
//                                                         border: hoveredBtn === `rf-${idx}` ? '1px solid #171717' : '1px solid #D1D1D1',
//                                                     }}>
//                                                     <Trash2 size={11} /> Remove
//                                                 </button>
//                                             )}
//                                         </div>

//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                                             <div>
//                                                 <Label>Title</Label>
//                                                 <input
//                                                     placeholder="Real-time sync"
//                                                     value={feat.title}
//                                                     onChange={e => handleFeatureChange(idx, "title", e.target.value)}
//                                                     style={{ ...inputStyle(false), backgroundColor: '#FFFFFF' }}
//                                                     onFocus={focusInput} onBlur={blurInput}
//                                                 />
//                                             </div>
//                                             <div>
//                                                 <Label>Caption</Label>
//                                                 <input
//                                                     placeholder="Short description"
//                                                     value={feat.caption}
//                                                     onChange={e => handleFeatureChange(idx, "caption", e.target.value)}
//                                                     style={{ ...inputStyle(false), backgroundColor: '#FFFFFF' }}
//                                                     onFocus={focusInput} onBlur={blurInput}
//                                                 />
//                                             </div>
//                                             <div className="md:col-span-2">
//                                                 <Label>Image URL</Label>
//                                                 <Field icon={Link}>
//                                                     <input
//                                                         placeholder="https://..."
//                                                         value={feat.image}
//                                                         onChange={e => handleFeatureChange(idx, "image", e.target.value)}
//                                                         style={{ ...inputStyle(), backgroundColor: '#FFFFFF' }}
//                                                         onFocus={focusInput} onBlur={blurInput}
//                                                     />
//                                                 </Field>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 ))}

//                                 <button
//                                     type="button"
//                                     onClick={addFeature}
//                                     onMouseEnter={() => setHoveredBtn('addfeat')}
//                                     onMouseLeave={() => setHoveredBtn(null)}
//                                     style={ghostBtn('addfeat')}
//                                 >
//                                     <Plus size={13} /> Add Feature
//                                 </button>
//                             </div>
//                         </SectionCard>

//                         {/* ── Submit ───────────────────────────────────────── */}
//                         <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '8px' }}>
//                             <button
//                                 type="submit"
//                                 disabled={submitting === "saving"}
//                                 onMouseEnter={() => setHoveredBtn('submit')}
//                                 onMouseLeave={() => setHoveredBtn(null)}
//                                 style={{
//                                     display: 'flex', alignItems: 'center', gap: '8px',
//                                     padding: '11px 28px', borderRadius: '8px',
//                                     fontSize: '14px', fontWeight: 500, cursor: submitting === "saving" ? 'not-allowed' : 'pointer',
//                                     fontFamily: font, transition: 'all 0.2s ease',
//                                     backgroundColor: submitting === "saving" ? '#888888' : hoveredBtn === 'submit' ? '#3D3D3D' : '#171717',
//                                     color: '#FFFFFF', border: '1px solid #171717',
//                                     opacity: submitting === "saving" ? 0.7 : 1,
//                                 }}>
//                                 <Send size={14} />
//                                 {submitting === "saving"
//                                     ? (isUpdate ? "Updating…" : "Saving…")
//                                     : (isUpdate ? "Update Project" : "Submit Project")}
//                             </button>
//                         </div>

//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default ProjectCreate;




























import { useState, useEffect } from "react";
import {
    Info, Star, Send, Trash2, Plus,
    Hash, AlignLeft, Tag, Link,
    Folder, ImageIcon, Images
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api.js";
import ImageCropper from "../components/common/ImageCropper.jsx";

const font = "Instrument Sans, sans-serif";

/* ── Atoms ─────────────────────────────────────────────────────────── */

const Label = ({ children }) => (
    <p style={{
        fontSize: "11px", fontWeight: 500, color: "#888",
        textTransform: "uppercase", letterSpacing: "0.08em",
        marginBottom: "6px", fontFamily: font,
    }}>
        {children}
    </p>
);

const IconField = ({ icon: Icon, children }) => (
    <div style={{ position: "relative" }}>
        {Icon && (
            <Icon size={14} style={{
                position: "absolute", left: "12px", top: "50%",
                transform: "translateY(-50%)", color: "#B0B0B0", pointerEvents: "none",
            }} />
        )}
        {children}
    </div>
);

const inputBase = (hasIcon = true) => ({
    width: "100%",
    padding: hasIcon ? "9px 12px 9px 36px" : "9px 12px",
    fontSize: "13px",
    border: "1px solid #D1D1D1",
    borderRadius: "8px",
    color: "#454545",
    backgroundColor: "#FFF",
    fontFamily: font,
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.15s ease",
});

const onFocus = e => (e.target.style.borderColor = "#888");
const onBlur = e => (e.target.style.borderColor = "#D1D1D1");

const Card = ({ icon: Icon, title, children }) => (
    <div style={{ backgroundColor: "#FFF", border: "1px solid #D1D1D1", borderRadius: "0.75rem", overflow: "hidden" }}>
        <div style={{
            padding: "14px 20px", borderBottom: "1px solid #D1D1D1",
            backgroundColor: "#F8F8FA", display: "flex", alignItems: "center", gap: "8px",
        }}>
            <Icon size={14} style={{ color: "#888" }} />
            <span style={{ fontSize: "11px", fontWeight: 500, color: "#888", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: font }}>
                {title}
            </span>
        </div>
        <div style={{ padding: "20px" }}>{children}</div>
    </div>
);

/* ── Main ───────────────────────────────────────────────────────────── */

const ProjectModel = () => {
    const { id: routeId } = useParams();
    const navigate = useNavigate();

    const isUpdate = routeId !== "0";

    const emptyForm = {
        id: "", name: "", description: "",
        category: "", href: "",
        Features: [{ title: "", caption: "", image: "" }],
    };

    const [form, setForm] = useState(emptyForm);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [hoveredBtn, setHoveredBtn] = useState(null);

    const [thumb, setThumb] = useState(null);       // File | null
    const [thumbPreview, setThumbPreview] = useState(null);       // URL string | null
    const [thumbSaved, setThumbSaved] = useState(false);      // existing cloudinary URL

    // { type:"existing", url, publicId, preview } | { type:"new", file, preview }
    const [shots, setShots] = useState([]);

    /* ── Fetch on update ─────────────────────────────────────────────── */
    useEffect(() => {
        if (!isUpdate) return;

        const load = async () => {
            setLoading(true);
            try {
                const { data } = await api.get(`/api/projects/${routeId}`);
                if (!data.success) return;
                const p = data.data;

                setForm({
                    id: p.id ?? "",
                    name: p.name ?? "",
                    description: p.description ?? "",
                    category: p.category ?? "",
                    href: p.href ?? "",
                    Features: p.Features?.length ? p.Features : [{ title: "", caption: "", image: "" }],
                });

                if (p.thumbnail?.url) {
                    setThumbPreview(p.thumbnail.url);
                    setThumbSaved(true);
                }

                if (p.screenshots?.length) {
                    setShots(p.screenshots.map(ss => ({
                        type: "existing", url: ss.url, publicId: ss.publicId, preview: ss.url,
                    })));
                }
            } catch {
                alert("Could not load project data.");
            } finally {
                setLoading(false);
            }
        };

        load();
    }, [isUpdate, routeId]);

    /* ── Field handlers ──────────────────────────────────────────────── */
    const handleField = e => setForm({ ...form, [e.target.name]: e.target.value });

    const onThumbPick = result => {
        const file = Array.isArray(result) ? result[0] : result;
        if (!file) return;
        if (thumbPreview && !thumbSaved) URL.revokeObjectURL(thumbPreview);
        setThumb(file);
        setThumbPreview(URL.createObjectURL(file));
        setThumbSaved(false);
    };

    const removeThumb = () => {
        if (thumbPreview && !thumbSaved) URL.revokeObjectURL(thumbPreview);
        setThumb(null);
        setThumbPreview(null);
        setThumbSaved(false);
    };

    const onShotPick = result => {
        const file = Array.isArray(result) ? result[0] : result;
        if (!file) return;
        setShots(prev => [...prev, { type: "new", file, preview: URL.createObjectURL(file) }]);
    };

    const removeShot = idx => {
        setShots(prev => {
            const item = prev[idx];
            if (item.type === "new") URL.revokeObjectURL(item.preview);
            return prev.filter((_, i) => i !== idx);
        });
    };

    /* ── Feature handlers ────────────────────────────────────────────── */
    const updateFeature = (idx, key, val) => {
        const list = [...form.Features];
        list[idx][key] = val;
        setForm({ ...form, Features: list });
    };
    const addFeature = () => setForm({ ...form, Features: [...form.Features, { title: "", caption: "", image: "" }] });
    const removeFeature = idx => setForm({ ...form, Features: form.Features.filter((_, i) => i !== idx) });

    /* ── Reset ───────────────────────────────────────────────────────── */
    const reset = () => {
        setForm(emptyForm);
        if (thumbPreview && !thumbSaved) URL.revokeObjectURL(thumbPreview);
        setThumb(null); setThumbPreview(null); setThumbSaved(false);
        shots.forEach(s => { if (s.type === "new") URL.revokeObjectURL(s.preview); });
        setShots([]);
    };

    /* ── Submit ──────────────────────────────────────────────────────── */
    const handleSubmit = async e => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const fd = new FormData();
            fd.append("id", form.id);
            fd.append("name", form.name);
            fd.append("category", form.category);
            fd.append("href", form.href);
            fd.append("description", form.description);
            fd.append("Features", JSON.stringify(form.Features));

            if (thumb) fd.append("image", thumb);

            if (isUpdate) {
                const kept = shots
                    .filter(s => s.type === "existing")
                    .map(({ url, publicId }) => ({ url, publicId }));
                fd.append("existingScreenshots", JSON.stringify(kept));
            }

            shots
                .filter(s => s.type === "new")
                .forEach(s => fd.append("screenshots", s.file));

            const { data } = isUpdate
                ? await api.put(`/api/projects/update/${routeId}`, fd)
                : await api.post("/api/projects/add", fd);

            if (!data.success) throw new Error(data.message || "Unknown error");

            alert(isUpdate ? "Project updated!" : "Project saved!");
            navigate("/projects");
            if (!isUpdate) reset();
        } catch (err) {
            alert(err?.response?.data?.message || err.message || "Something went wrong");
        } finally {
            setSubmitting(false);
        }
    };

    /* ── Ghost button style ──────────────────────────────────────────── */
    const ghost = key => ({
        display: "inline-flex", alignItems: "center", gap: "6px",
        padding: "8px 14px", borderRadius: "6px", fontSize: "13px", fontWeight: 500,
        cursor: "pointer", transition: "all 0.15s ease", alignSelf: "flex-start",
        fontFamily: font,
        backgroundColor: hoveredBtn === key ? "#171717" : "#F8F8FA",
        color: hoveredBtn === key ? "#FFF" : "#454545",
        border: hoveredBtn === key ? "1px solid #171717" : "1px solid #D1D1D1",
    });

    const hov = key => () => setHoveredBtn(key);
    const unhov = () => setHoveredBtn(null);

    /* ── Loading ─────────────────────────────────────────────────────── */
    if (loading) return (
        <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#F8F8FA", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font }}>
            <p style={{ color: "#888", fontSize: "14px" }}>Loading project…</p>
        </div>
    );

    /* ── Render ──────────────────────────────────────────────────────── */
    return (
        <div style={{ width: "100%", backgroundColor: "#F8F8FA", minHeight: "100vh", fontFamily: font }}>
            <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

                <div style={{ borderBottom: "1px solid #D1D1D1", paddingBottom: "1.5rem", marginBottom: "2rem" }}>
                    <p style={{ fontSize: "12px", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>
                        Forms / Projects
                    </p>
                    <h1 style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", fontWeight: 500, color: "#171717", letterSpacing: "-0.04em", margin: 0 }}>
                        {isUpdate ? "Update Project" : "Create Project"}
                    </h1>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="space-y-5">

                        {/* Thumbnail */}
                        <Card icon={ImageIcon} title="Thumbnail">
                            {thumbPreview ? (
                                <div style={{ position: "relative", width: "100%", aspectRatio: "2/1", borderRadius: "10px", overflow: "hidden", border: "1px solid #D1D1D1" }}>
                                    <img src={thumbPreview} alt="Thumbnail" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />

                                    <button type="button" onClick={removeThumb} onMouseEnter={hov("rm-thumb")} onMouseLeave={unhov}
                                        style={{ position: "absolute", top: "10px", right: "10px", width: "28px", height: "28px", borderRadius: "50%", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: hoveredBtn === "rm-thumb" ? "rgba(0,0,0,0.85)" : "rgba(0,0,0,0.55)", color: "#FFF", transition: "background-color 0.15s" }}>
                                        <Trash2 size={12} />
                                    </button>

                                    <ImageCropper accept="image/*" aspectRatio={2} cropShape="rect" showPreview={false} onChange={onThumbPick}>
                                        <button type="button" onMouseEnter={hov("rep-thumb")} onMouseLeave={unhov}
                                            style={{ position: "absolute", top: "10px", right: "48px", padding: "4px 10px", borderRadius: "5px", border: "none", cursor: "pointer", fontSize: "11px", fontFamily: font, fontWeight: 500, backgroundColor: hoveredBtn === "rep-thumb" ? "rgba(0,0,0,0.85)" : "rgba(0,0,0,0.55)", color: "#FFF", transition: "background-color 0.15s" }}>
                                            Replace
                                        </button>
                                    </ImageCropper>
                                </div>
                            ) : (
                                <ImageCropper accept="image/*" aspectRatio={2} cropShape="rect" showPreview={false} onChange={onThumbPick}>
                                    <div
                                        style={{ width: "100%", aspectRatio: "2/1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", cursor: "pointer", backgroundColor: "#F8F8FA", border: "1px dashed #D1D1D1", borderRadius: "10px", transition: "background-color 0.15s" }}
                                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#F0F0F2")}
                                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#F8F8FA")}
                                    >
                                        <div style={{ width: "44px", height: "44px", borderRadius: "50%", backgroundColor: "#EBEBED", border: "1px solid #D1D1D1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <ImageIcon size={18} style={{ color: "#888" }} />
                                        </div>
                                        <div style={{ textAlign: "center" }}>
                                            <p style={{ fontSize: "13px", fontWeight: 500, color: "#454545", margin: "0 0 3px", fontFamily: font }}>Upload Thumbnail</p>
                                            <p style={{ fontSize: "11px", color: "#888", margin: 0, fontFamily: font }}>2:1 ratio recommended</p>
                                        </div>
                                    </div>
                                </ImageCropper>
                            )}
                        </Card>

                        {/* Screenshots */}
                        <Card icon={Images} title="Screenshots">
                            {shots.length > 0 && (
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: "8px", marginBottom: "12px" }}>
                                    {shots.map((s, idx) => (
                                        <div key={idx} style={{ position: "relative", borderRadius: "8px", overflow: "hidden", aspectRatio: "2/1", border: "1px solid #D1D1D1", backgroundColor: "#F8F8FA" }}>
                                            <img src={s.preview} alt={`Screenshot ${idx + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                                            <span style={{ position: "absolute", bottom: "4px", left: "4px", fontSize: "9px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: font, padding: "2px 5px", borderRadius: "3px", backgroundColor: s.type === "existing" ? "rgba(0,0,0,0.45)" : "rgba(22,163,74,0.85)", color: "#FFF" }}>
                                                {s.type === "existing" ? "saved" : "new"}
                                            </span>
                                            <button type="button" onClick={() => removeShot(idx)} onMouseEnter={hov(`rm-s-${idx}`)} onMouseLeave={unhov}
                                                style={{ position: "absolute", top: "4px", right: "4px", width: "20px", height: "20px", borderRadius: "50%", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: hoveredBtn === `rm-s-${idx}` ? "rgba(0,0,0,0.85)" : "rgba(0,0,0,0.55)", color: "#FFF", transition: "background-color 0.15s" }}>
                                                <Trash2 size={9} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <ImageCropper accept="image/*" aspectRatio={2} cropShape="rect" showPreview={false} onChange={onShotPick}>
                                <button type="button" onMouseEnter={hov("add-shot")} onMouseLeave={unhov} style={ghost("add-shot")}>
                                    <Plus size={13} /> Add Screenshot
                                </button>
                            </ImageCropper>
                            <p style={{ fontSize: "11px", color: "#888", marginTop: "8px", fontFamily: font }}>
                                Add one at a time · each opens the cropper · 2:1 ratio
                            </p>
                        </Card>

                        {/* Basic Info */}
                        <Card icon={Info} title="Basic Information">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>ID</Label>
                                    <IconField icon={Hash}>
                                        <input name="id" placeholder="project-id" value={form.id} onChange={handleField} required
                                            style={inputBase()} onFocus={onFocus} onBlur={onBlur} />
                                    </IconField>
                                </div>
                                <div>
                                    <Label>Name</Label>
                                    <IconField icon={Folder}>
                                        <input name="name" placeholder="Name of Platform" value={form.name} onChange={handleField} required
                                            style={inputBase()} onFocus={onFocus} onBlur={onBlur} />
                                    </IconField>
                                </div>
                                <div>
                                    <Label>Category</Label>
                                    <IconField icon={Tag}>
                                        <input name="category" placeholder="Web / Mobile App" value={form.category} onChange={handleField}
                                            style={inputBase()} onFocus={onFocus} onBlur={onBlur} />
                                    </IconField>
                                </div>
                                {/* <div>
                                    <Label>URL</Label>
                                    <IconField icon={Link}>
                                        <input name="href" placeholder="https://..." value={form.href} onChange={handleField}
                                            style={inputBase()} onFocus={onFocus} onBlur={onBlur} />
                                    </IconField>
                                </div> */}
                                <div className="md:col-span-2">
                                    <Label>Description</Label>
                                    <div style={{ position: "relative" }}>
                                        <AlignLeft size={14} style={{ position: "absolute", left: "12px", top: "10px", color: "#B0B0B0", pointerEvents: "none" }} />
                                        <textarea name="description" placeholder="Overview of the project..." value={form.description} onChange={handleField} rows={3}
                                            style={{ ...inputBase(), paddingTop: "9px", resize: "vertical" }} onFocus={onFocus} onBlur={onBlur} />
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Features */}
                        <Card icon={Star} title="Features">
                            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                {form.Features.map((feat, idx) => (
                                    <div key={idx} style={{ border: "1px solid #D1D1D1", borderRadius: "8px", padding: "16px", backgroundColor: "#F8F8FA" }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                                            <span style={{ fontSize: "11px", fontWeight: 500, color: "#888", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                                                Feature {idx + 1}
                                            </span>
                                            {form.Features.length > 1 && (
                                                <button type="button" onClick={() => removeFeature(idx)} onMouseEnter={hov(`rf-${idx}`)} onMouseLeave={unhov}
                                                    style={{ display: "flex", alignItems: "center", gap: "4px", padding: "4px 10px", borderRadius: "5px", fontSize: "12px", cursor: "pointer", transition: "all 0.15s ease", fontFamily: font, backgroundColor: hoveredBtn === `rf-${idx}` ? "#171717" : "#FFF", color: hoveredBtn === `rf-${idx}` ? "#FFF" : "#888", border: hoveredBtn === `rf-${idx}` ? "1px solid #171717" : "1px solid #D1D1D1" }}>
                                                    <Trash2 size={11} /> Remove
                                                </button>
                                            )}
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            <div>
                                                <Label>Title</Label>
                                                <input placeholder="Real-time sync" value={feat.title} onChange={e => updateFeature(idx, "title", e.target.value)}
                                                    style={{ ...inputBase(false), backgroundColor: "#FFF" }} onFocus={onFocus} onBlur={onBlur} />
                                            </div>
                                            <div>
                                                <Label>Caption</Label>
                                                <input placeholder="Short description" value={feat.caption} onChange={e => updateFeature(idx, "caption", e.target.value)}
                                                    style={{ ...inputBase(false), backgroundColor: "#FFF" }} onFocus={onFocus} onBlur={onBlur} />
                                            </div>
                                            {/* <div className="md:col-span-2">
                                                <Label>Image URL</Label>
                                                <IconField icon={Link}>
                                                    <input placeholder="https://..." value={feat.image} onChange={e => updateFeature(idx, "image", e.target.value)}
                                                        style={{ ...inputBase(), backgroundColor: "#FFF" }} onFocus={onFocus} onBlur={onBlur} />
                                                </IconField>
                                            </div> */}
                                        </div>
                                    </div>
                                ))}
                                <button type="button" onClick={addFeature} onMouseEnter={hov("add-feat")} onMouseLeave={unhov} style={ghost("add-feat")}>
                                    <Plus size={13} /> Add Feature
                                </button>
                            </div>
                        </Card>

                        {/* Submit */}
                        <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: "8px" }}>
                            <button type="submit" disabled={submitting} onMouseEnter={hov("submit")} onMouseLeave={unhov}
                                style={{ display: "flex", alignItems: "center", gap: "8px", padding: "11px 28px", borderRadius: "8px", fontSize: "14px", fontWeight: 500, cursor: submitting ? "not-allowed" : "pointer", fontFamily: font, transition: "all 0.2s ease", backgroundColor: submitting ? "#888" : hoveredBtn === "submit" ? "#3D3D3D" : "#171717", color: "#FFF", border: "1px solid #171717", opacity: submitting ? 0.7 : 1 }}>
                                <Send size={14} />
                                {submitting
                                    ? (isUpdate ? "Updating…" : "Saving…")
                                    : (isUpdate ? "Update Project" : "Submit Project")}
                            </button>
                        </div>

                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProjectModel;