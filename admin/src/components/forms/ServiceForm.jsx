// import { useState } from "react";
// import { Button } from '../common/Button';
// import api from '../../services/api.js'
// import toast from 'react-hot-toast'
// import { useEffect } from "react";
// import { Spinner } from "../common/Spinner.jsx";

// export const ServiceForm = ({ mode,
//     initialData,
//     closeModal,
//     refreshServices }) => {

//     const [preview, setPreview] = useState(null);
//     const [loading, setLoading] = useState(false)
//     const [formData, setFormData] = useState({
//         title: "",
//         desc: "",
//         tags: "",
//         image: null,
//     });

//     const handleChange = (e) => {
//         const { name, value, files } = e.target;
//         // console.log(files, 'files data');

//         if (files) {
//             setFormData({
//                 ...formData,
//                 image: files[0]
//             });
//             setPreview(URL.createObjectURL(files[0]));

//         }
//         else {
//             setFormData({
//                 ...formData, [name]: value,
//             })
//         }
//         // console.log(formData);
//     };


//     useEffect(() => {
//         try {
//             if (mode === "edit" && initialData) {
//                 setFormData(initialData);
//             }

//         }
//         catch (error) {
//             toast.error(error.message)
//         }
//     }, [mode, initialData])


//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true)

//         try {
//             const dataToSend = new FormData();

//             //append mix data from formData to dataToSend
//             for (const key in formData) {
//                 dataToSend.append(key, formData[key]);
//             }
//             // console.log(dataToSend, 'data to send');

//             if (mode === "create") {
//                 const res = await api.post("/api/services", dataToSend);
//                 // console.log(res.data);
//                 toast.success(res.data.msg);
//             }
//             else {
//                 const resp = await api.put(`/api/services/${initialData._id}`, dataToSend);
//                 toast.success(resp.data.msg);
//             }

//             refreshServices();
//             closeModal();
//         }
//         catch (error) {
//             toast.error(error.message);
//         }
//         finally {
//             setLoading(false)
//         }
//     };




//     // No outer wrapper — Modal provides the container
//     return (
//         <form onSubmit={handleSubmit} className="flex flex-col gap-2">
//             <div className="flex flex-col items-center gap-1">
//                 <label htmlFor="mediaUpload" className="cursor-pointer group relative">

//                     {/* Circle Preview */}
//                     <div className="w-20 h-20 rounded-full border-2 border-dashed border-cyan-400 flex items-center justify-center overflow-hidden bg-cyan-50 hover:border-cyan-600 transition">
//                         {preview ? (
//                             <img
//                                 src={preview}
//                                 alt="Preview"
//                                 className="w-full h-full object-cover rounded-full"
//                             />
//                         ) : (
//                             <span className="text-3xl">📷</span>
//                         )}
//                     </div>

//                     {/* Small edit badge */}
//                     <span className="absolute bottom-0 right-0 bg-cyan-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">✎</span>

//                 </label>

//                 <input
//                     id="mediaUpload"
//                     type="file"
//                     name="image"
//                     multiple
//                     accept="image/*"
//                     onChange={handleChange}
//                     className="hidden"
//                 />

//                 <span className="text-xs text-gray-400">Upload Photo</span>
//             </div>

//             <div className="grid gap-2">
//                 <input type="text" name="title" placeholder="Service Title"
//                     value={formData.title}
//                     onChange={handleChange} required
//                     className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

//                 <textarea name="desc" placeholder="Enter service Description"
//                     value={formData.desc}
//                     onChange={handleChange} rows={2}
//                     className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none" />
//             </div>

//             <div className="grid gap-2">
//                 <input type="text" name="tags" placeholder="Tags, separated by comma"
//                     value={formData.tags}
//                     onChange={handleChange} required
//                     className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

//             </div>

//             <Button
//                 type="submit"
//                 className="w-full bg-cyan-600 text-white hover:bg-cyan-700 py-2 rounded-lg transition font-semibold text-sm mt-1"
//                 child={
//                     loading ? (
//                         <span className="flex items-center justify-center gap-2">
//                             <Spinner size={4} color="white" />
//                             Creating...
//                         </span>
//                     )
//                         : mode === 'create' ? 'Create Service' : 'Edit Service'
//                 }

//                 title={mode === 'create' ? 'Creating Service' : 'Editing Service'}
//             />

//         </form>
//     );
// }































import { useState, useEffect } from "react";
import { Button } from '../common/Button';
import api from '../../services/api.js'
import toast from 'react-hot-toast'
import { Spinner } from "../common/Spinner.jsx";
import { Upload } from 'lucide-react';

const font = 'Instrument Sans, sans-serif';

export const ServiceForm = ({ mode, initialData, closeModal, refreshServices }) => {

    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [hoveredBtn, setHoveredBtn] = useState(null);
    const [formData, setFormData] = useState({
        title: "", desc: "", tags: "", image: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setFormData({ ...formData, image: files[0] });
            setPreview(URL.createObjectURL(files[0]));
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    useEffect(() => {
        try {
            if (mode === "edit" && initialData) setFormData(initialData);
        } catch (error) {
            toast.error(error.message);
        }
    }, [mode, initialData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const dataToSend = new FormData();
            for (const key in formData) dataToSend.append(key, formData[key]);
            if (mode === "create") {
                const res = await api.post("/api/services", dataToSend);
                toast.success(res.data.msg);
            } else {
                const resp = await api.put(`/api/services/${initialData._id}`, dataToSend);
                toast.success(resp.data.msg);
            }
            refreshServices();
            closeModal();
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
    <div
    className="fixed inset-0 flex items-center justify-center z-50"
    style={{ backgroundColor: 'rgba(23, 23, 23, 0.4)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
    onClick={() => setVisible(false)}
>
    {/* Inner container — stop propagation so clicking form doesn't close */}
    <div
        className="w-full mx-4 sm:mx-0 sm:max-w-md rounded-xl overflow-hidden"
        style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #D1D1D1',
            boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
            fontFamily: font,
        }}
        onClick={e => e.stopPropagation()}
    >
        {/* Modal Header */}
        <div
            className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}
        >
            <p style={{ fontSize: '11px', fontWeight: 500, color: '#888888', textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>
                {mode === 'create' ? 'New Service' : 'Edit Service'}
            </p>
            <button
                type="button"
                onClick={() => setVisible(false)}
                className="flex items-center justify-center w-6 h-6 rounded-md transition-all duration-150"
                style={{ color: '#B0B0B0', backgroundColor: 'transparent', border: 'none', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#F8F8FA'; e.currentTarget.style.color = '#171717'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#B0B0B0'; }}
            >
                ✕
            </button>
        </div>

        {/* Form Body */}
        <div className="p-5">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" style={{ fontFamily: font }}>

                {/* Image Upload */}
                <div className="flex flex-col items-center gap-2">
                    <label htmlFor="mediaUpload" className="cursor-pointer relative inline-block">
                        <div
                            className="w-20 h-20 rounded-full overflow-hidden flex items-center justify-center transition-all duration-150"
                            style={{ border: '2px dashed #D1D1D1', backgroundColor: '#F8F8FA' }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = '#888888'}
                            onMouseLeave={e => e.currentTarget.style.borderColor = '#D1D1D1'}
                        >
                            {preview
                                ? <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                : <Upload size={20} style={{ color: '#B0B0B0' }} />
                            }
                        </div>
                        <span
                            className="absolute bottom-0 right-0 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                            style={{ backgroundColor: '#171717', color: '#FFFFFF' }}
                        >✎</span>
                    </label>
                    <input id="mediaUpload" type="file" name="image" multiple accept="image/*" onChange={handleChange} className="hidden" />
                    <span className="text-xs" style={{ color: '#888888' }}>Upload Photo</span>
                </div>

                {/* Title */}
                <input
                    type="text" name="title" placeholder="Service Title"
                    value={formData.title} onChange={handleChange} required
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-all duration-150"
                    style={{ border: '1px solid #D1D1D1', color: '#454545', backgroundColor: '#FFFFFF', fontFamily: font }}
                    onFocus={e => e.target.style.borderColor = '#888888'}
                    onBlur={e => e.target.style.borderColor = '#D1D1D1'}
                />

                {/* Description */}
                <textarea
                    name="desc" placeholder="Service Description"
                    value={formData.desc} onChange={handleChange} rows={3}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none transition-all duration-150"
                    style={{ border: '1px solid #D1D1D1', color: '#454545', backgroundColor: '#FFFFFF', fontFamily: font }}
                    onFocus={e => e.target.style.borderColor = '#888888'}
                    onBlur={e => e.target.style.borderColor = '#D1D1D1'}
                />

                {/* Tags */}
                <input
                    type="text" name="tags" placeholder="Tags, separated by comma"
                    value={formData.tags} onChange={handleChange} required
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-all duration-150"
                    style={{ border: '1px solid #D1D1D1', color: '#454545', backgroundColor: '#FFFFFF', fontFamily: font }}
                    onFocus={e => e.target.style.borderColor = '#888888'}
                    onBlur={e => e.target.style.borderColor = '#D1D1D1'}
                />

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    onMouseEnter={() => setHoveredBtn('submit')}
                    onMouseLeave={() => setHoveredBtn(null)}
                    className="w-full py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all duration-150"
                    style={{
                        fontFamily: font,
                        border: '1px solid #171717',
                        backgroundColor: loading ? '#888888' : hoveredBtn === 'submit' ? '#3D3D3D' : '#171717',
                        color: '#FFFFFF',
                        opacity: loading ? 0.7 : 1,
                        cursor: loading ? 'not-allowed' : 'pointer',
                    }}
                >
                    {loading
                        ? <><Spinner size={4} color="white" />{mode === 'create' ? 'Creating...' : 'Saving...'}</>
                        : mode === 'create' ? 'Create Service' : 'Save Changes'
                    }
                </button>
            </form>
        </div>
    </div>
</div>
    );
}