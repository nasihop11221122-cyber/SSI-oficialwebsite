// import { useState } from "react";
// import { Button } from '../common/Button';
// import api from '../../services/api.js'
// import toast from 'react-hot-toast'
// import { useEffect } from "react";
// import { Spinner } from "../common/Spinner.jsx";

// export const CertificateForm = ({ mode,
//     initialData,
//     closeModal,
//     refreshCertificates }) => {

//     const [preview, setPreview] = useState(null);
//     const [loading, setLoading] = useState(false)
//     const [formData, setFormData] = useState({
//         stdName: "",
//         desc: "",
//         code: "",
//         date: "",
//         ceoName: 'SYED MUNIB',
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
//                 console.log(dataToSend);
//                 const res = await api.post("/api/certificate", formData);
//                 // console.log(res.data);
//                 toast.success(res.data.msg);
//             }
//             else {
//                 const resp = await api.put(`/api/certificate/${initialData._id}`, formData);
//                 toast.success(resp.data.msg);
//             }

//             refreshCertificates();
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


//             {/* <div className="flex flex-col items-center gap-1"> */}
//             {/* <label htmlFor="mediaUpload" className="cursor-pointer group relative"> */}

//             {/* Circle Preview */}
//             {/* <div className="w-20 h-20 rounded-full border-2 border-dashed border-cyan-400 flex items-center justify-center overflow-hidden bg-cyan-50 hover:border-cyan-600 transition">
//                         {preview ? (
//                             <img
//                                 src={preview}
//                                 alt="Preview"
//                                 className="w-full h-full object-cover rounded-full"
//                             />
//                         ) : (
//                             <span className="text-3xl">📷</span>
//                         )}
//                     </div> */}

//             {/* Small edit badge */}
//             {/* <span className="absolute bottom-0 right-0 bg-cyan-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">✎</span> */}

//             {/* </label> */}
//             {/* <input
//                     id="mediaUpload"
//                     type="file"
//                     name="image"
//                     multiple
//                     accept="image/*"
//                     onChange={handleChange}
//                     className="hidden"
//                 />

//                 <span className="text-xs text-gray-400">Upload Photo</span>
//             </div> */}


//             <div className="grid gap-2">
//                 <input type="text" name="stdName" placeholder="Student Name"
//                     value={formData.stdName}
//                     onChange={handleChange} required
//                     className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

//                 <textarea name="desc" placeholder="Enter Certificate Description"
//                     value={formData.desc}
//                     onChange={handleChange} rows={2}
//                     className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none" />
//             </div>

//             <div className="grid gap-2">
//                 <input type="text" name="code" placeholder="Certificate Code"
//                     value={formData.code}
//                     onChange={handleChange} required
//                     className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

//             </div>

//             <div className="grid grid-cols-2 gap-2">
//                 <input type="date" name="date" placeholder="issue Date"
//                     value={formData.date}
//                     onChange={handleChange} required
//                     className="border border-cyan-300 px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />

//                 <input type="text" name="ceoName" placeholder="CEO Name"
//                     value={formData.ceoName}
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
//                         : mode === 'create' ? 'Create Certificate' : 'Edit Certificate'
//                 }

//                 title={mode === 'create' ? 'Creating Certificate' : 'Editing Certificate'}
//             />

//         </form>
//     );
// }






























import { useState, useEffect } from "react";
import { Button } from '../common/Button';
import api from '../../services/api.js';
import toast from 'react-hot-toast';
import { Spinner } from "../common/Spinner.jsx";

const font = 'Instrument Sans, sans-serif';

export const CertificateForm = ({ mode, initialData, closeModal, refreshCertificates }) => {
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [hoveredBtn, setHoveredBtn] = useState(false);
    const [formData, setFormData] = useState({
        stdName: "",
        desc: "",
        code: "",
        date: "",
        ceoName: 'SYED MUNIB',
    });

    const inputStyle = {
        width: '100%',
        padding: '10px 12px',
        border: '1px solid #D1D1D1',
        borderRadius: '8px',
        backgroundColor: '#FFFFFF',
        color: '#454545',
        fontSize: '14px',
        outline: 'none',
        fontFamily: font,
        transition: 'border-color 0.15s',
        boxSizing: 'border-box'
    };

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
        if (mode === "edit" && initialData) {
            setFormData(initialData);
        }
    }, [mode, initialData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Note: If your API expects JSON, use formData directly. 
            // If it expects Multipart, use dataToSend as you defined before.
            if (mode === "create") {
                const res = await api.post("/api/certificate", formData);
                toast.success(res.data.msg);
            } else {
                const resp = await api.put(`/api/certificate/${initialData._id}`, formData);
                toast.success(resp.data.msg);
            }
            refreshCertificates();
            closeModal();
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form 
            onSubmit={handleSubmit} 
            className="flex flex-col gap-4" 
            style={{ fontFamily: font }}
        >
            {/* Form Header */}
            <div style={{ marginBottom: '8px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 500, color: '#171717', letterSpacing: '-0.02em', margin: 0 }}>
                    {mode === 'create' ? 'Create Certificate' : 'Edit Certificate'}
                </h2>
                <p style={{ fontSize: '12px', color: '#888888' }}>Enter the details for the official record.</p>
            </div>

            <div className="grid gap-3">
                <input 
                    type="text" 
                    name="stdName" 
                    placeholder="Student Name"
                    value={formData.stdName}
                    onChange={handleChange} 
                    required
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = '#171717'}
                    onBlur={(e) => e.target.style.borderColor = '#D1D1D1'}
                />

                <textarea 
                    name="desc" 
                    placeholder="Enter Certificate Description"
                    value={formData.desc}
                    onChange={handleChange} 
                    rows={3}
                    style={inputStyle}
                    className="resize-none"
                    onFocus={(e) => e.target.style.borderColor = '#171717'}
                    onBlur={(e) => e.target.style.borderColor = '#D1D1D1'}
                />
            </div>

            <div className="grid gap-3">
                <input 
                    type="text" 
                    name="code" 
                    placeholder="Certificate Code"
                    value={formData.code}
                    onChange={handleChange} 
                    required
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = '#171717'}
                    onBlur={(e) => e.target.style.borderColor = '#D1D1D1'}
                />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                    <label style={{ fontSize: '11px', color: '#888888', textTransform: 'uppercase' }}>Issue Date</label>
                    <input 
                        type="date" 
                        name="date" 
                        value={formData.date}
                        onChange={handleChange} 
                        required
                        style={inputStyle}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label style={{ fontSize: '11px', color: '#888888', textTransform: 'uppercase' }}>Authorized Signatory</label>
                    <input 
                        type="text" 
                        name="ceoName" 
                        placeholder="CEO Name"
                        value={formData.ceoName}
                        onChange={handleChange} 
                        required
                        style={inputStyle}
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => setHoveredBtn(true)}
                onMouseLeave={() => setHoveredBtn(false)}
                style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 500,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontFamily: font,
                    transition: 'all 0.15s',
                    backgroundColor: loading ? '#888888' : (hoveredBtn ? '#3D3D3D' : '#171717'),
                    color: '#FFFFFF',
                    border: 'none',
                    marginTop: '10px'
                }}
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <Spinner size={4} color="white" />
                        Processing...
                    </span>
                ) : (
                    mode === 'create' ? 'Create Certificate' : 'Save Changes'
                )}
            </button>
        </form>
    );
}