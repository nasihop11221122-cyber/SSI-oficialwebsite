


// import { useState } from "react";


// import {
//     Info,
//     Image,
//     Star,
//     Send,
//     Trash2,
//     Plus,
//     Hash,

//     AlignLeft,
//     Tag,
//     Upload,

//     Link,
//     CheckCircle2,
//     Folder
// } from 'lucide-react';




// import api from "../services/api.js";





// const ProjectCreate = () => {

//     const [Form, setForm] = useState({
//         id: "",
//         name: "",
//         thumbnailimage: "",
//         description: "",
//         category: "",
//         href: "",
//         screenshots: [""],
//         Features: [
//             {
//                 title: "",
//                 caption: "",
//                 image: ""
//             }
//         ],
//     });




//     // input change
//     const handleChange = (e) => {
//         setForm({ ...Form, [e.target.name]: e.target.value });
//     };




//     // screenshots
//     const handleScreenshotChange = (idx, value) => {
//         const updated = [...Form.screenshots];
//         updated[idx] = value;
//         setForm({ ...Form, screenshots: updated });
//     };




//     const addScreenshot = () => {
//         setForm({ ...Form, screenshots: [...Form.screenshots, ""] });
//     };




//     const removeScreenshot = (idx) => {
//         const filtered = Form.screenshots.filter((_, i) => i !== idx);
//         setForm({ ...Form, screenshots: filtered });
//     };




//     // features
//     const handleFeatureChange = (idx, field, value) => {
//         const updated = [...Form.Features];
//         updated[idx][field] = value;
//         setForm({ ...Form, Features: updated });
//     };



//     const addFeature = () => {
//         setForm({
//             ...Form,
//             Features: [...Form.Features, { title: "", caption: "", image: "" }],
//         });
//     };





//     const removeFeature = (idx) => {
//         const filtered = Form.Features.filter((_, i) => i !== idx);
//         setForm({ ...Form, Features: filtered });
//     };




//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         try {


//             const formData = new FormData();


//             formData.append("id", Form.id);
//             formData.append("name", Form.name);
//             formData.append("category", Form.category);
//             formData.append("href", Form.href);
//             formData.append("description", Form.description);


//             formData.append("screenshots", JSON.stringify(Form.screenshots));
//             formData.append("Features", JSON.stringify(Form.Features));


//             if (Form.thumbnailimage) {
//                 formData.append("image", Form.thumbnailimage);
//             }

//             const { data } = await api.post("/projects/add", formData);

//             console.log("Response:", data);

//             if (data.success) {
//                 alert("Project saved successfully");

//                 setForm({
//                     id: "",
//                     name: "",
//                     thumbnailimage: "",
//                     description: "",
//                     category: "",
//                     href: "",
//                     screenshots: [""],
//                     Features: [
//                         { title: "", caption: "", image: "" }
//                     ],
//                 });
//             }

//         } catch (error) {
//             console.log(error);
//             alert("Something went wrong");
//         }
//     };







//     return (




//         <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6">

//             <div className="max-w-5xl mx-auto">



//                 <div className="mb-8">
//                     <div className="flex items-center gap-2 text-sm text-gray-400 mb-1">
//                         <span className="tracking-wide">FORMS</span>
//                         <span className="text-gray-300">/</span>
//                         <span className="text-gray-500">project data</span>
//                     </div>
//                     <h1 className="text-3xl sm:text-4xl font-light text-gray-800 tracking-tight">
//                         Project <span className="font-medium">Data</span>
//                     </h1>
//                     <div className="w-12 h-0.5 bg-gray-400 mt-2"></div>
//                 </div>





//                 <form onSubmit={handleSubmit} className="space-y-6">






//                     <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all hover:shadow-md hover:border-gray-300">
//                         <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
//                             <Info className="w-4 h-4 text-gray-400" />
//                             <h2 className="text-sm font-medium text-gray-700 uppercase tracking-wide">Basic Information</h2>
//                         </div>
//                         <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
//                             <div className="space-y-1">
//                                 <label className="text-xs text-gray-500">ID</label>
//                                 <div className="relative group">
//                                     <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-hover:text-gray-500 transition" />
//                                     <input
//                                         name="id"
//                                         placeholder="id...."
//                                         value={Form.id}
//                                         onChange={handleChange}
//                                         className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-all group-hover:border-gray-300"
//                                         required
//                                     />
//                                 </div>
//                             </div>
//                             <div className="space-y-1">
//                                 <label className="text-xs text-gray-500">Name</label>
//                                 <div className="relative group">
//                                     <Folder className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-hover:text-gray-500 transition" />
//                                     <input
//                                         name="name"
//                                         placeholder="Name of Platform"
//                                         value={Form.name}
//                                         onChange={handleChange}
//                                         className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-all group-hover:border-gray-300"
//                                         required
//                                     />
//                                 </div>
//                             </div>
//                             <div className="md:col-span-2">
//                                 <label className="text-xs text-gray-500">Thumbnails</label>
//                                 <div className="relative group">
//                                     <Upload className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-hover:text-gray-500 transition" />
//                                     <input
//                                         type="file"
//                                         onChange={(e) => setForm({ ...Form, thumbnailimage: e.target.files[0] })}
//                                         className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl file:mr-3 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:bg-gray-800 file:text-white hover:file:bg-black transition-all group-hover:border-gray-300"
//                                     />
//                                 </div>
//                                 {Form.thumbnailimage && (
//                                     <div className="mt-1 text-xs text-gray-500 flex items-center gap-1">
//                                         <CheckCircle2 className="w-3 h-3 text-gray-600" /> {Form.thumbnailimage.name}
//                                     </div>
//                                 )}
//                             </div>
//                             <div className="space-y-1">
//                                 <label className="text-xs text-gray-500">Category</label>
//                                 <div className="relative group">
//                                     <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-hover:text-gray-500 transition" />
//                                     <input
//                                         name="category"
//                                         placeholder="Web / Mobileapp"
//                                         value={Form.category}
//                                         onChange={handleChange}
//                                         className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-all group-hover:border-gray-300"
//                                     />
//                                 </div>
//                             </div>
//                             <div className="space-y-1">
//                                 <label className="text-xs text-gray-500">URL(href)</label>
//                                 <div className="relative group">
//                                     <Link className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-hover:text-gray-500 transition" />
//                                     <input
//                                         name="href"
//                                         placeholder="https://..."
//                                         value={Form.href}
//                                         onChange={handleChange}
//                                         className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-all group-hover:border-gray-300"
//                                     />
//                                 </div>
//                             </div>
//                             <div className="md:col-span-2">
//                                 <label className="text-xs text-gray-500">Description</label>
//                                 <div className="relative group">
//                                     <AlignLeft className="absolute left-3 top-3 w-4 h-4 text-gray-300 group-hover:text-gray-500 transition" />
//                                     <textarea
//                                         name="description"
//                                         placeholder="Overview of the project..."
//                                         value={Form.description}
//                                         onChange={handleChange}
//                                         rows="3"
//                                         className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-all group-hover:border-gray-300 resize-y"
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     </div>






//                     <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all hover:shadow-md hover:border-gray-300">
//                         <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
//                             <Image className="w-4 h-4 text-gray-400" />
//                             <h2 className="text-sm font-medium text-gray-700 uppercase tracking-wide">Screenshots</h2>
//                         </div>
//                         <div className="p-6">
//                             <div className="space-y-3">
//                                 {Form.screenshots.map((url, idx) => (
//                                     <div key={idx} className="flex flex-col sm:flex-row gap-3 group/item">
//                                         <div className="flex-1">
//                                             <input
//                                                 type="file"
//                                                 value={url}
//                                                 onChange={(e) => handleScreenshotChange(idx, e.target.value)}
//                                                 className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-all hover:border-gray-300"
//                                             />
//                                         </div>
//                                         {Form.screenshots.length > 1 && (
//                                             <button
//                                                 type="button"
//                                                 onClick={() => removeScreenshot(idx)}
//                                                 className="text-gray-400 hover:text-red-500 transition flex items-center gap-1 text-sm justify-center sm:justify-start"
//                                             >
//                                                 <Trash2 className="w-4 h-4" /> Remove
//                                             </button>
//                                         )}
//                                     </div>
//                                 ))}
//                                 <button
//                                     type="button"
//                                     onClick={addScreenshot}
//                                     className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all"
//                                 >
//                                     <Plus className="w-4 h-4" /> Add screenshot
//                                 </button>
//                             </div>
//                         </div>
//                     </div>





//                     <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all hover:shadow-md hover:border-gray-300">

                        
//                         <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
//                             <Star className="w-4 h-4 text-gray-400" />
//                             <h2 className="text-sm font-medium text-gray-700 uppercase tracking-wide">Features</h2>
//                         </div>
//                         <div className="p-6">
//                             <div className="space-y-4">
//                                 {Form.Features.map((feat, idx) => (
//                                     <div key={idx} className="border border-gray-100 rounded-xl p-4 hover:border-gray-200 transition-all">
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                             <div>
//                                                 <label className="text-xs text-gray-400 block mb-1">Title</label>
//                                                 <input
//                                                     placeholder="Real-time sync"
//                                                     value={feat.title}
//                                                     onChange={(e) => handleFeatureChange(idx, "title", e.target.value)}
//                                                     className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-all hover:border-gray-300"
//                                                 />
//                                             </div>
//                                             <div>
//                                                 <label className="text-xs text-gray-400 block mb-1">Caption</label>
//                                                 <input
//                                                     placeholder="Short description"
//                                                     value={feat.caption}
//                                                     onChange={(e) => handleFeatureChange(idx, "caption", e.target.value)}
//                                                     className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-all hover:border-gray-300"
//                                                 />
//                                             </div>
//                                             <div className="md:col-span-2">
//                                                 <label className="text-xs text-gray-400 block mb-1">Image URL</label>
//                                                 <input
//                                                     placeholder="https://..."
//                                                     value={feat.image}
//                                                     onChange={(e) => handleFeatureChange(idx, "image", e.target.value)}
//                                                     className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 transition-all hover:border-gray-300"
//                                                 />
//                                             </div>
//                                         </div>
//                                         {Form.Features.length > 1 && (
//                                             <button
//                                                 type="button"
//                                                 onClick={() => removeFeature(idx)}
//                                                 className="mt-3 text-xs text-gray-400 hover:text-red-500 transition flex items-center gap-1"
//                                             >
//                                                 <Trash2 className="w-3 h-3" /> Remove feature
//                                             </button>
//                                         )}
//                                     </div>
//                                 ))}
//                                 <button
//                                     type="button"
//                                     onClick={addFeature}
//                                     className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all"
//                                 >
//                                     <Plus className="w-4 h-4" /> Add feature
//                                 </button>
//                             </div>
//                         </div>
//                     </div>


//                     <div className="flex justify-end pt-2">
//                         <button
//                             type="submit"
//                             className="group px-8 py-3 bg-gray-900 text-white rounded-xl font-medium flex items-center gap-2 transition-all hover:bg-black hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
//                         >
//                             <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                             Submit Project
//                         </button>
//                     </div>



//                 </form>



//             </div>
//         </div>








//     );



// };






// export default ProjectCreate;














































import { useState } from "react";
import {
    Info, Image, Star, Send, Trash2, Plus,
    Hash, AlignLeft, Tag, Upload, Link,
    CheckCircle2, Folder
} from 'lucide-react';
import api from "../services/api.js";

const font = 'Instrument Sans, sans-serif';

const Label = ({ children }) => (
    <p style={{ fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px', fontFamily: font }}>
        {children}
    </p>
);

const Field = ({ icon: Icon, children }) => (
    <div style={{ position: 'relative' }}>
        {Icon && <Icon size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0B0', pointerEvents: 'none' }} />}
        {children}
    </div>
);

const inputStyle = (hasIcon = true) => ({
    width: '100%',
    padding: hasIcon ? '9px 12px 9px 36px' : '9px 12px',
    fontSize: '13px',
    border: '1px solid #D1D1D1',
    borderRadius: '8px',
    color: '#454545',
    backgroundColor: '#FFFFFF',
    fontFamily: font,
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.15s ease'
});

const SectionCard = ({ icon: Icon, title, children }) => (
    <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1', borderRadius: '0.75rem', overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid #D1D1D1', backgroundColor: '#F8F8FA', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Icon size={14} style={{ color: '#888888' }} />
            <span style={{ fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: font }}>
                {title}
            </span>
        </div>
        <div style={{ padding: '20px' }}>
            {children}
        </div>
    </div>
);

const ProjectCreate = () => {
    const [Form, setForm] = useState({
        id: "", name: "", thumbnailimage: "", description: "",
        category: "", href: "",
        screenshots: [""],
        Features: [{ title: "", caption: "", image: "" }],
    });

    const [hoveredBtn, setHoveredBtn] = useState(null);

    const handleChange = (e) => setForm({ ...Form, [e.target.name]: e.target.value });

    const handleScreenshotChange = (idx, value) => {
        const updated = [...Form.screenshots];
        updated[idx] = value;
        setForm({ ...Form, screenshots: updated });
    };
    const addScreenshot = () => setForm({ ...Form, screenshots: [...Form.screenshots, ""] });
    const removeScreenshot = (idx) => setForm({ ...Form, screenshots: Form.screenshots.filter((_, i) => i !== idx) });

    const handleFeatureChange = (idx, field, value) => {
        const updated = [...Form.Features];
        updated[idx][field] = value;
        setForm({ ...Form, Features: updated });
    };
    const addFeature = () => setForm({ ...Form, Features: [...Form.Features, { title: "", caption: "", image: "" }] });
    const removeFeature = (idx) => setForm({ ...Form, Features: Form.Features.filter((_, i) => i !== idx) });

    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     try {
    //         const formData = new FormData();
    //         formData.append("id", Form.id);
    //         formData.append("name", Form.name);
    //         formData.append("category", Form.category);
    //         formData.append("href", Form.href);
    //         formData.append("description", Form.description);
    //         formData.append("screenshots", JSON.stringify(Form.screenshots));
    //         formData.append("Features", JSON.stringify(Form.Features));
    //         if (Form.thumbnailimage) formData.append("image", Form.thumbnailimage);
    //         const { data } = await api.post("/projects/add", formData);
    //         if (data.success) {
    //             alert("Project saved successfully");
    //             setForm({ id: "", name: "", thumbnailimage: "", description: "", category: "", href: "", screenshots: [""], Features: [{ title: "", caption: "", image: "" }] });
    //         }
    //     } catch (error) {
    //         console.log(error);
    //         alert("Something went wrong");
    //     }
    // };



    

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {


            const formData = new FormData();


            formData.append("id", Form.id);
            formData.append("name", Form.name);
            formData.append("category", Form.category);
            formData.append("href", Form.href);
            formData.append("description", Form.description);


            formData.append("screenshots", JSON.stringify(Form.screenshots));
            formData.append("Features", JSON.stringify(Form.Features));


            if (Form.thumbnailimage) {
                formData.append("image", Form.thumbnailimage);
            }

            const { data } = await api.post("/api/projects/add", formData);

            console.log("Response:", data);

            if (data.success) {
                alert("Project saved successfully");

                setForm({
                    id: "",
                    name: "",
                    thumbnailimage: "",
                    description: "",
                    category: "",
                    href: "",
                    screenshots: [""],
                    Features: [
                        { title: "", caption: "", image: "" }
                    ],
                });
            }

        } catch (error) {
            console.log(error);
            alert("Something went wrong");
        }
    };






    const focusInput = e => e.target.style.borderColor = '#888888';
    const blurInput = e => e.target.style.borderColor = '#D1D1D1';

    return (
        <div style={{ width: "100%", backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: font }}>
            <div className=" mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

                {/* ── Header ── */}
                <div style={{ borderBottom: '1px solid #D1D1D1', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
                    <p style={{ fontSize: '12px', color: '#888888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                        Forms / Projects
                    </p>
                    <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500, color: '#171717', letterSpacing: '-0.04em', margin: 0 }}>
                        Create Project
                    </h1>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="space-y-5">

                        {/* ── Basic Info ── */}
                        <SectionCard icon={Info} title="Basic Information">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                {/* ID */}
                                <div>
                                    <Label>ID</Label>
                                    <Field icon={Hash}>
                                        <input name="id" placeholder="project-id" value={Form.id} onChange={handleChange} required
                                            style={inputStyle()} onFocus={focusInput} onBlur={blurInput} />
                                    </Field>
                                </div>

                                {/* Name */}
                                <div>
                                    <Label>Name</Label>
                                    <Field icon={Folder}>
                                        <input name="name" placeholder="Name of Platform" value={Form.name} onChange={handleChange} required
                                            style={inputStyle()} onFocus={focusInput} onBlur={blurInput} />
                                    </Field>
                                </div>

                                {/* Category */}
                                <div>
                                    <Label>Category</Label>
                                    <Field icon={Tag}>
                                        <input name="category" placeholder="Web / Mobile App" value={Form.category} onChange={handleChange}
                                            style={inputStyle()} onFocus={focusInput} onBlur={blurInput} />
                                    </Field>
                                </div>

                                {/* URL */}
                                <div>
                                    <Label>URL (href)</Label>
                                    <Field icon={Link}>
                                        <input name="href" placeholder="https://..." value={Form.href} onChange={handleChange}
                                            style={inputStyle()} onFocus={focusInput} onBlur={blurInput} />
                                    </Field>
                                </div>

                                {/* Thumbnail */}
                                <div className="md:col-span-2">
                                    <Label>Thumbnail</Label>
                                    <div style={{
                                        border: '1px dashed #D1D1D1', borderRadius: '8px',
                                        backgroundColor: '#F8F8FA', padding: '16px',
                                        display: 'flex', alignItems: 'center', gap: '12px'
                                    }}>
                                        <div style={{
                                            width: '36px', height: '36px', borderRadius: '8px',
                                            backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                        }}>
                                            <Upload size={15} style={{ color: '#B0B0B0' }} />
                                        </div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <input
                                                type="file"
                                                onChange={e => setForm({ ...Form, thumbnailimage: e.target.files[0] })}
                                                style={{ width: '100%', fontSize: '13px', color: '#454545', fontFamily: font, cursor: 'pointer' }}
                                            />
                                            {Form.thumbnailimage && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '6px' }}>
                                                    <CheckCircle2 size={12} style={{ color: '#4F4F4F' }} />
                                                    <span style={{ fontSize: '12px', color: '#4F4F4F' }}>{Form.thumbnailimage.name}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="md:col-span-2">
                                    <Label>Description</Label>
                                    <div style={{ position: 'relative' }}>
                                        <AlignLeft size={14} style={{ position: 'absolute', left: '12px', top: '10px', color: '#B0B0B0', pointerEvents: 'none' }} />
                                        <textarea
                                            name="description"
                                            placeholder="Overview of the project..."
                                            value={Form.description}
                                            onChange={handleChange}
                                            rows={3}
                                            style={{ ...inputStyle(), paddingTop: '9px', resize: 'vertical' }}
                                            onFocus={focusInput} onBlur={blurInput}
                                        />
                                    </div>
                                </div>
                            </div>
                        </SectionCard>

                        {/* ── Screenshots ── */}
                        <SectionCard icon={Image} title="Screenshots">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {Form.screenshots.map((url, idx) => (
                                    <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                        <div style={{ flex: 1 }}>
                                            <input
                                                type="file"
                                                value={url}
                                                onChange={e => handleScreenshotChange(idx, e.target.value)}
                                                style={{ ...inputStyle(false), cursor: 'pointer' }}
                                                onFocus={focusInput} onBlur={blurInput}
                                            />
                                        </div>
                                        {Form.screenshots.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeScreenshot(idx)}
                                                onMouseEnter={() => setHoveredBtn(`ss-${idx}`)}
                                                onMouseLeave={() => setHoveredBtn(null)}
                                                style={{
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    width: '34px', height: '34px', borderRadius: '6px', flexShrink: 0,
                                                    cursor: 'pointer', transition: 'all 0.15s ease', border: '1px solid #D1D1D1',
                                                    backgroundColor: hoveredBtn === `ss-${idx}` ? '#171717' : '#F8F8FA',
                                                    color: hoveredBtn === `ss-${idx}` ? '#FFFFFF' : '#B0B0B0',
                                                }}>
                                                <Trash2 size={13} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={addScreenshot}
                                    onMouseEnter={() => setHoveredBtn('addss')}
                                    onMouseLeave={() => setHoveredBtn(null)}
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                                        padding: '8px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
                                        cursor: 'pointer', transition: 'all 0.15s ease', alignSelf: 'flex-start',
                                        fontFamily: font,
                                        backgroundColor: hoveredBtn === 'addss' ? '#171717' : '#F8F8FA',
                                        color: hoveredBtn === 'addss' ? '#FFFFFF' : '#454545',
                                        border: hoveredBtn === 'addss' ? '1px solid #171717' : '1px solid #D1D1D1',
                                    }}>
                                    <Plus size={13} /> Add Screenshot
                                </button>
                            </div>
                        </SectionCard>

                        {/* ── Features ── */}
                        <SectionCard icon={Star} title="Features">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {Form.Features.map((feat, idx) => (
                                    <div
                                        key={idx}
                                        style={{ border: '1px solid #D1D1D1', borderRadius: '8px', padding: '16px', backgroundColor: '#F8F8FA' }}
                                    >
                                        {/* Feature index pill */}
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                            <span style={{ fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                                                Feature {idx + 1}
                                            </span>
                                            {Form.Features.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeFeature(idx)}
                                                    onMouseEnter={() => setHoveredBtn(`rf-${idx}`)}
                                                    onMouseLeave={() => setHoveredBtn(null)}
                                                    style={{
                                                        display: 'flex', alignItems: 'center', gap: '4px',
                                                        padding: '4px 10px', borderRadius: '5px', fontSize: '12px',
                                                        cursor: 'pointer', transition: 'all 0.15s ease', fontFamily: font,
                                                        backgroundColor: hoveredBtn === `rf-${idx}` ? '#171717' : '#FFFFFF',
                                                        color: hoveredBtn === `rf-${idx}` ? '#FFFFFF' : '#888888',
                                                        border: hoveredBtn === `rf-${idx}` ? '1px solid #171717' : '1px solid #D1D1D1',
                                                    }}>
                                                    <Trash2 size={11} /> Remove
                                                </button>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            <div>
                                                <Label>Title</Label>
                                                <input
                                                    placeholder="Real-time sync"
                                                    value={feat.title}
                                                    onChange={e => handleFeatureChange(idx, "title", e.target.value)}
                                                    style={{ ...inputStyle(false), backgroundColor: '#FFFFFF' }}
                                                    onFocus={focusInput} onBlur={blurInput}
                                                />
                                            </div>
                                            <div>
                                                <Label>Caption</Label>
                                                <input
                                                    placeholder="Short description"
                                                    value={feat.caption}
                                                    onChange={e => handleFeatureChange(idx, "caption", e.target.value)}
                                                    style={{ ...inputStyle(false), backgroundColor: '#FFFFFF' }}
                                                    onFocus={focusInput} onBlur={blurInput}
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <Label>Image URL</Label>
                                                <Field icon={Link}>
                                                    <input
                                                        placeholder="https://..."
                                                        value={feat.image}
                                                        onChange={e => handleFeatureChange(idx, "image", e.target.value)}
                                                        style={{ ...inputStyle(), backgroundColor: '#FFFFFF' }}
                                                        onFocus={focusInput} onBlur={blurInput}
                                                    />
                                                </Field>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    onClick={addFeature}
                                    onMouseEnter={() => setHoveredBtn('addfeat')}
                                    onMouseLeave={() => setHoveredBtn(null)}
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                                        padding: '8px 14px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
                                        cursor: 'pointer', transition: 'all 0.15s ease', alignSelf: 'flex-start',
                                        fontFamily: font,
                                        backgroundColor: hoveredBtn === 'addfeat' ? '#171717' : '#F8F8FA',
                                        color: hoveredBtn === 'addfeat' ? '#FFFFFF' : '#454545',
                                        border: hoveredBtn === 'addfeat' ? '1px solid #171717' : '1px solid #D1D1D1',
                                    }}>
                                    <Plus size={13} /> Add Feature
                                </button>
                            </div>
                        </SectionCard>

                        {/* ── Submit ── */}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '8px' }}>
                            <button
                                type="submit"
                                onMouseEnter={() => setHoveredBtn('submit')}
                                onMouseLeave={() => setHoveredBtn(null)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '8px',
                                    padding: '11px 28px', borderRadius: '8px',
                                    fontSize: '14px', fontWeight: 500, cursor: 'pointer',
                                    fontFamily: font, transition: 'all 0.2s ease',
                                    backgroundColor: hoveredBtn === 'submit' ? '#3D3D3D' : '#171717',
                                    color: '#FFFFFF', border: '1px solid #171717',
                                }}>
                                <Send size={14} /> Submit Project
                            </button>
                        </div>

                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProjectCreate;