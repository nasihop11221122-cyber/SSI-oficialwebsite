// import React, { useState, useEffect } from 'react';
// import { Edit2, Trash2, Mail, Calendar, Briefcase, User, MoreVertical, Clock, XCircle, Check, CheckCircle } from 'lucide-react';
// import api from '../services/api.js'
// import toast from 'react-hot-toast'
// import { Button } from '../components/common/Button.jsx';
// import SkeletonTable from '../components/common/SkeletonTable.jsx';

// const ApplyPage = () => {
//     const [applies, setApplies] = useState([]);
//     const [isLoading, setIsLoading] = useState(true);


//     // Simulate fetching data from an response API
//     const fetchApplies = async () => {
//         try {
//             setIsLoading(true);

//             const response = await api.get('/api/apply');
//             console.log(response.data);

//             // Simulate network delay for realistic effect
//             await new Promise(resolve => setTimeout(resolve, 1200));
//             setApplies(response.data.applyData);
//             toast.success(response.data.msg)
//             setIsLoading(false);
//         }
//         catch (error) {
//             toast.error(error.message);
//             setIsLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchApplies();
//     }, []);

//     // --- Loading State for skeloton structure ---
//     if (isLoading) {
//         return (
//             <SkeletonTable
//                 gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
//                 count={4} />
//         );
//     }

//     // here will be helper functions and handlers...
//     const handleDelete = async (userId) => {
//         try {
//             const res = await api.delete(`/api/apply/${userId}`);
//             toast.success(res.data.msg)

//             fetchApplies();
//         }
//         catch (error) {
//             toast.error(error.message)
//         }

//     }

//     const handleStatus = async (applyId, status) => {
//         try {
//             const resp = await api.put(`/api/apply/status/${applyId}`, { status });
//             toast.success(resp.data.msg)

//             // updating UI imediatly...
//             setApplies(prev => prev.map(apply => apply._id === applyId ? { ...apply, status: status } : apply)
//             )


//         }
//         catch (error) {
//             toast.error(error.message)
//         }
//     }

//     // if data is not found then...
//     if (applies?.length === 0) {
//         return (
//             <div className="flex flex-col items-center justify-center h-full text-gray-500 animate-in fade-in zoom-in duration-500">
//                 <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
//                     <Briefcase size={40} className="text-gray-300" />
//                 </div>
//                 <h3 className="text-xl font-semibold text-gray-700">No applications found</h3>
//                 <p className="text-sm mt-2">All caught up! There are no pending applies to review.</p>
//             </div>
//         );
//     }



//     return (
//         <>
//             <div className="w-full h-full p-4 sm:p-6 overflow-y-auto max-h-full scrollbar-hide">

//                 {/* Table Wrapper */}
//                 <div className="overflow-x-auto bg-white rounded-xl shadow-lg border border-cyan-100">
//                     <table className="w-full text-left border-collapse min-w-[800px]">
//                         <thead>
//                             <tr className="bg-gradient-to-r from-cyan-600 to-cyan-700 text-white shadow-sm">
//                                 <th className="p-4 font-semibold text-sm tracking-wide rounded-tl-xl">Applicant</th>
//                                 <th className="p-4 font-semibold text-sm tracking-wide">Course / Role</th>
//                                 <th className="p-4 font-semibold text-sm tracking-wide">Date Applied</th>
//                                 <th className="p-4 font-semibold text-sm tracking-wide">Status</th>
//                                 <th className="p-4 font-semibold text-sm tracking-wide text-right rounded-tr-xl">Actions</th>
//                             </tr>
//                         </thead>

//                         <tbody className="divide-y divide-gray-100">
//                             {applies?.map((app) => (
//                                 <tr
//                                     key={app._id}
//                                     className="group hover:bg-cyan-50/50 transition-colors duration-200"
//                                 >
//                                     {/* Applicant Column */}
//                                     <td className="p-4">
//                                         <div className="flex items-center gap-3">
//                                             <div className="w-10 h-10 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold shadow-sm border border-cyan-200 shrink-0 uppercase">
//                                                 {app.firstName[0]}{app.lastName[0]}
//                                             </div>
//                                             <div>
//                                                 <div className="font-bold text-gray-800 group-hover:text-cyan-700 transition-colors">
//                                                     {app.firstName} {app.lastName}
//                                                 </div>
//                                                 <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
//                                                     <Mail size={12} className="text-cyan-400" />
//                                                     <span className="truncate max-w-[150px] sm:max-w-[200px]">{app.email}</span>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </td>

//                                     {/* Course Column */}
//                                     <td className="p-4">
//                                         <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
//                                             <Briefcase size={16} className="text-cyan-600/70" />
//                                             {app.course}
//                                         </div>
//                                     </td>

//                                     {/* Date Column */}
//                                     <td className="p-4">
//                                         <div className="flex items-center gap-2 text-sm text-gray-600">
//                                             <Calendar size={16} className="text-cyan-600/70" />
//                                             {new Date(app.createdAt).toLocaleDateString(undefined, {
//                                                 year: 'numeric',
//                                                 month: 'short',
//                                                 day: 'numeric'
//                                             })}
//                                         </div>
//                                     </td>

//                                     {/* Status Column */}
//                                     <td className="p-4">
//                                         <div className={`
//                                         flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold w-fit border
//                                         ${app.status === "accepted" ? "bg-green-50 text-green-700 border-green-200" :
//                                                 app.status === "rejected" ? "bg-red-50 text-red-700 border-red-200" :
//                                                     "bg-yellow-50 text-yellow-700 border-yellow-200"}
//                                     `}>
//                                             {app.status === "accepted" && <CheckCircle size={14} />}
//                                             {app.status === "rejected" && <XCircle size={14} />}
//                                             {app.status === "pending" && <Clock size={14} />}
//                                             <span className="capitalize">{app.status}</span>
//                                         </div>
//                                     </td>

//                                     {/* Actions Column */}
//                                     <td className="p-4">
//                                         <div className="flex items-center justify-end gap-2">
//                                             {/* Using mock Button components mapped to your prop structure */}
//                                             <Button
//                                                 onClick={() => handleStatus(app._id, 'accepted')}
//                                                 className="px-3 py-1.5 text-xs font-medium text-green-800 hover:text-white bg-green-50 hover:bg-green-600 rounded-md border border-green-200 hover:border-transparent transition-all"
//                                                 title="Accept Application"
//                                                 child="Accept"
//                                             />
//                                             <Button
//                                                 onClick={() => handleStatus(app._id, 'rejected')}
//                                                 className="px-3 py-1.5 text-xs font-medium text-red-800 hover:text-white bg-red-50 hover:bg-red-600 rounded-md border border-red-200 hover:border-transparent transition-all"
//                                                 title="Reject Application"
//                                                 child="Reject"
//                                             />
//                                             <div className="w-px h-6 bg-gray-200 mx-1"></div>
//                                             <Button
//                                                 onClick={() => handleDelete(app._id)}
//                                                 className="p-1.5 text-gray-400 hover:text-white hover:bg-red-500 rounded-md transition-all"
//                                                 title="Delete Application"
//                                                 icon={Trash2}
//                                             />
//                                         </div>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>
//         </>
//     )

// }

// export default ApplyPage



















































// import React, { useState, useEffect } from 'react';
// import { Trash2, Mail, Calendar, Briefcase, Clock, XCircle, CheckCircle } from 'lucide-react';
// import api from '../services/api.js';
// import toast from 'react-hot-toast';
// import { Button } from '../components/common/Button.jsx';
// import SkeletonTable from '../components/common/SkeletonTable.jsx';

// const ApplyPage = () => {
//     const [applies, setApplies] = useState([]);
//     const [isLoading, setIsLoading] = useState(true);

//     const fetchApplies = async () => {
//         try {
//             setIsLoading(true);
//             const response = await api.get('/api/apply');
//             console.log(response.data);
//             await new Promise(resolve => setTimeout(resolve, 1200));
//             setApplies(response.data.applyData);
//             toast.success(response.data.msg);
//             setIsLoading(false);
//         } catch (error) {
//             toast.error(error.message);
//             setIsLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchApplies();
//     }, []);

//     if (isLoading) {
//         return (
//             <SkeletonTable
//                 gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
//                 count={4}
//             />
//         );
//     }

//     const handleDelete = async (userId) => {
//         try {
//             const res = await api.delete(`/api/apply/${userId}`);
//             toast.success(res.data.msg);
//             fetchApplies();
//         } catch (error) {
//             toast.error(error.message);
//         }
//     };

//     const handleStatus = async (applyId, status) => {
//         try {
//             const resp = await api.put(`/api/apply/status/${applyId}`, { status });
//             toast.success(resp.data.msg);
//             setApplies(prev =>
//                 prev.map(apply =>
//                     apply._id === applyId ? { ...apply, status } : apply
//                 )
//             );
//         } catch (error) {
//             toast.error(error.message);
//         }
//     };

//     if (applies?.length === 0) {
//         return (
//             <div className="flex flex-col items-center justify-center h-full min-h-[60vh] animate-in fade-in zoom-in duration-500">
//                 <div
//                     className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
//                     style={{ backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1' }}
//                 >
//                     <Briefcase size={36} style={{ color: '#B0B0B0' }} />
//                 </div>
//                 <h3 className="text-lg font-medium" style={{ color: '#171717', fontFamily: 'Instrument Sans, sans-serif' }}>
//                     No applications found
//                 </h3>
//                 <p className="text-sm mt-1.5" style={{ color: '#6D6D6D', fontFamily: 'Instrument Sans, sans-serif' }}>
//                     All caught up — no pending applications to review.
//                 </p>
//             </div>
//         );
//     }

//     return (
//         <div
//             className="flex-1 min-h-screen w-full overflow-y-auto"
//             style={{ backgroundColor: '#F8F8FA', fontFamily: 'Instrument Sans, sans-serif' }}
//         >
//             <div className="p-5 sm:p-7 lg:p-9">

//                 {/* Page Header */}
//                 <div className="mb-7">
//                     <h1
//                         className="text-2xl sm:text-3xl font-medium tracking-tight"
//                         style={{ color: '#171717', letterSpacing: '-0.04em' }}
//                     >
//                         Applications
//                     </h1>
//                     <p className="text-sm mt-1" style={{ color: '#6D6D6D' }}>
//                         Review and manage incoming applicants
//                     </p>
//                 </div>

//                 {/* Stats Row */}
//                 <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-7">
//                     {[
//                         { label: 'Total', value: applies.length, color: '#171717' },
//                         { label: 'Accepted', value: applies.filter(a => a.status === 'accepted').length, color: '#3D3D3D' },
//                         { label: 'Pending', value: applies.filter(a => a.status === 'pending').length, color: '#5D5D5D' },
//                     ].map((stat) => (
//                         <div
//                             key={stat.label}
//                             className="rounded-xl p-4 sm:p-5"
//                             style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1' }}
//                         >
//                             <div className="text-2xl sm:text-3xl font-medium" style={{ color: stat.color, letterSpacing: '-0.05em' }}>
//                                 {stat.value}
//                             </div>
//                             <div className="text-xs sm:text-sm mt-0.5" style={{ color: '#888888' }}>
//                                 {stat.label}
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Desktop Table */}
//                 <div
//                     className="hidden md:block rounded-xl overflow-hidden"
//                     style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1' }}
//                 >
//                     <div className="overflow-x-auto">
//                         <table className="w-full text-left border-collapse min-w-[720px]">
//                             <thead>
//                                 <tr style={{ borderBottom: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
//                                     {['Applicant', 'Course / Role', 'Date Applied', 'Status', ''].map((h, i) => (
//                                         <th
//                                             key={i}
//                                             className="px-5 py-3.5 text-xs font-medium tracking-widest uppercase"
//                                             style={{ color: '#888888' }}
//                                         >
//                                             {h}
//                                         </th>
//                                     ))}
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {applies?.map((app, idx) => (
//                                     <tr
//                                         key={app._id}
//                                         className="group transition-colors duration-150"
//                                         style={{
//                                             borderBottom: idx !== applies.length - 1 ? '1px solid #D1D1D1' : 'none',
//                                         }}
//                                         onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F8F8FA'}
//                                         onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
//                                     >
//                                         {/* Applicant */}
//                                         <td className="px-5 py-4">
//                                             <div className="flex items-center gap-3">
//                                                 <div
//                                                     className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 uppercase"
//                                                     style={{
//                                                         backgroundColor: '#F8F8FA',
//                                                         border: '1px solid #D1D1D1',
//                                                         color: '#3D3D3D',
//                                                     }}
//                                                 >
//                                                     {app.firstName[0]}{app.lastName[0]}
//                                                 </div>
//                                                 <div>
//                                                     <div className="text-sm font-medium" style={{ color: '#171717' }}>
//                                                         {app.firstName} {app.lastName}
//                                                     </div>
//                                                     <div className="flex items-center gap-1 mt-0.5">
//                                                         <Mail size={11} style={{ color: '#B0B0B0' }} />
//                                                         <span className="text-xs truncate max-w-[160px]" style={{ color: '#888888' }}>
//                                                             {app.email}
//                                                         </span>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </td>

//                                         {/* Course */}
//                                         <td className="px-5 py-4">
//                                             <div className="flex items-center gap-2">
//                                                 <Briefcase size={14} style={{ color: '#B0B0B0' }} />
//                                                 <span className="text-sm" style={{ color: '#454545' }}>{app.course}</span>
//                                             </div>
//                                         </td>

//                                         {/* Date */}
//                                         <td className="px-5 py-4">
//                                             <div className="flex items-center gap-2">
//                                                 <Calendar size={14} style={{ color: '#B0B0B0' }} />
//                                                 <span className="text-sm" style={{ color: '#454545' }}>
//                                                     {new Date(app.createdAt).toLocaleDateString(undefined, {
//                                                         year: 'numeric', month: 'short', day: 'numeric'
//                                                     })}
//                                                 </span>
//                                             </div>
//                                         </td>

//                                         {/* Status */}
//                                         <td className="px-5 py-4">
//                                             <StatusBadge status={app.status} />
//                                         </td>

//                                         {/* Actions */}
//                                         <td className="px-5 py-4">
//                                             <div className="flex items-center justify-end gap-2">
//                                                 <ActionBtn
//                                                     label="Accept"
//                                                     onClick={() => handleStatus(app._id, 'accepted')}
//                                                     hoverBg="#171717"
//                                                     hoverColor="#FFFFFF"
//                                                 />
//                                                 <ActionBtn
//                                                     label="Reject"
//                                                     onClick={() => handleStatus(app._id, 'rejected')}
//                                                     hoverBg="#4F4F4F"
//                                                     hoverColor="#FFFFFF"
//                                                 />
//                                                 <div style={{ width: '1px', height: '20px', backgroundColor: '#D1D1D1', margin: '0 2px' }} />
//                                                 <button
//                                                     onClick={() => handleDelete(app._id)}
//                                                     title="Delete"
//                                                     className="p-1.5 rounded-md transition-all duration-150"
//                                                     style={{ color: '#B0B0B0', border: '1px solid transparent' }}
//                                                     onMouseEnter={e => {
//                                                         e.currentTarget.style.backgroundColor = '#171717';
//                                                         e.currentTarget.style.color = '#FFFFFF';
//                                                     }}
//                                                     onMouseLeave={e => {
//                                                         e.currentTarget.style.backgroundColor = 'transparent';
//                                                         e.currentTarget.style.color = '#B0B0B0';
//                                                     }}
//                                                 >
//                                                     <Trash2 size={15} />
//                                                 </button>
//                                             </div>
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>

//                 {/* Mobile Cards */}
//                 <div className="md:hidden space-y-3">
//                     {applies?.map((app) => (
//                         <div
//                             key={app._id}
//                             className="rounded-xl p-4"
//                             style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1' }}
//                         >
//                             <div className="flex items-start justify-between gap-3">
//                                 <div className="flex items-center gap-3">
//                                     <div
//                                         className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold uppercase shrink-0"
//                                         style={{ backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', color: '#3D3D3D' }}
//                                     >
//                                         {app.firstName[0]}{app.lastName[0]}
//                                     </div>
//                                     <div>
//                                         <div className="font-medium text-sm" style={{ color: '#171717' }}>
//                                             {app.firstName} {app.lastName}
//                                         </div>
//                                         <div className="text-xs mt-0.5 flex items-center gap-1" style={{ color: '#888888' }}>
//                                             <Mail size={11} style={{ color: '#B0B0B0' }} />
//                                             <span className="truncate max-w-[180px]">{app.email}</span>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <StatusBadge status={app.status} />
//                             </div>

//                             <div
//                                 className="mt-3 pt-3 flex flex-wrap gap-3 text-xs"
//                                 style={{ borderTop: '1px solid #D1D1D1', color: '#6D6D6D' }}
//                             >
//                                 <span className="flex items-center gap-1.5">
//                                     <Briefcase size={12} style={{ color: '#B0B0B0' }} /> {app.course}
//                                 </span>
//                                 <span className="flex items-center gap-1.5">
//                                     <Calendar size={12} style={{ color: '#B0B0B0' }} />
//                                     {new Date(app.createdAt).toLocaleDateString(undefined, {
//                                         year: 'numeric', month: 'short', day: 'numeric'
//                                     })}
//                                 </span>
//                             </div>

//                             <div className="mt-3 flex items-center gap-2">
//                                 <ActionBtn label="Accept" onClick={() => handleStatus(app._id, 'accepted')} hoverBg="#171717" hoverColor="#FFFFFF" fullWidth />
//                                 <ActionBtn label="Reject" onClick={() => handleStatus(app._id, 'rejected')} hoverBg="#4F4F4F" hoverColor="#FFFFFF" fullWidth />
//                                 <button
//                                     onClick={() => handleDelete(app._id)}
//                                     className="p-2 rounded-md transition-all duration-150 shrink-0"
//                                     style={{ color: '#B0B0B0', border: '1px solid #D1D1D1' }}
//                                     onMouseEnter={e => {
//                                         e.currentTarget.style.backgroundColor = '#171717';
//                                         e.currentTarget.style.color = '#FFFFFF';
//                                         e.currentTarget.style.borderColor = '#171717';
//                                     }}
//                                     onMouseLeave={e => {
//                                         e.currentTarget.style.backgroundColor = 'transparent';
//                                         e.currentTarget.style.color = '#B0B0B0';
//                                         e.currentTarget.style.borderColor = '#D1D1D1';
//                                     }}
//                                 >
//                                     <Trash2 size={15} />
//                                 </button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//             </div>
//         </div>
//     );
// };

// // --- Sub-components ---

// const StatusBadge = ({ status }) => {
//     const map = {
//         accepted: { icon: <CheckCircle size={12} />, color: '#3D3D3D', bg: '#F8F8FA', border: '#D1D1D1' },
//         rejected: { icon: <XCircle size={12} />, color: '#888888', bg: '#F8F8FA', border: '#D1D1D1' },
//         pending:  { icon: <Clock size={12} />,     color: '#5D5D5D', bg: '#F8F8FA', border: '#D1D1D1' },
//     };
//     const s = map[status] || map.pending;
//     return (
//         <span
//             className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium capitalize"
//             style={{ color: s.color, backgroundColor: s.bg, border: `1px solid ${s.border}` }}
//         >
//             {s.icon} {status}
//         </span>
//     );
// };

// const ActionBtn = ({ label, onClick, hoverBg, hoverColor, fullWidth }) => (
//     <button
//         onClick={onClick}
//         className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 ${fullWidth ? 'flex-1' : ''}`}
//         style={{
//             color: '#454545',
//             backgroundColor: '#F8F8FA',
//             border: '1px solid #D1D1D1',
//             fontFamily: 'Instrument Sans, sans-serif',
//         }}
//         onMouseEnter={e => {
//             e.currentTarget.style.backgroundColor = hoverBg;
//             e.currentTarget.style.color = hoverColor;
//             e.currentTarget.style.borderColor = hoverBg;
//         }}
//         onMouseLeave={e => {
//             e.currentTarget.style.backgroundColor = '#F8F8FA';
//             e.currentTarget.style.color = '#454545';
//             e.currentTarget.style.borderColor = '#D1D1D1';
//         }}
//     >
//         {label}
//     </button>
// );

// export default ApplyPage;













import React, { useState } from 'react';
import { Trash2, Mail, Calendar, Briefcase, Clock, XCircle, CheckCircle } from 'lucide-react';

// ─── DUMMY DATA — swap this out when API is ready ───────────────────────────
const DUMMY_APPLIES = [
    {
        _id: '1',
        firstName: 'Ahmed',
        lastName: 'Khan',
        email: 'ahmed.khan@gmail.com',
        course: 'Web Development',
        status: 'pending',
        createdAt: '2025-01-10T10:00:00Z',
    },
    {
        _id: '2',
        firstName: 'Sara',
        lastName: 'Malik',
        email: 'sara.malik@gmail.com',
        course: 'Graphic Design',
        status: 'accepted',
        createdAt: '2025-01-12T08:30:00Z',
    },
    {
        _id: '3',
        firstName: 'Usman',
        lastName: 'Ali',
        email: 'usman.ali@outlook.com',
        course: 'Cybersecurity',
        status: 'rejected',
        createdAt: '2025-01-14T14:00:00Z',
    },
    {
        _id: '4',
        firstName: 'Fatima',
        lastName: 'Noor',
        email: 'fatima.noor@gmail.com',
        course: 'UI/UX Design',
        status: 'pending',
        createdAt: '2025-01-15T09:15:00Z',
    },
    {
        _id: '5',
        firstName: 'Bilal',
        lastName: 'Raza',
        email: 'bilal.raza@yahoo.com',
        course: 'Mobile Development',
        status: 'accepted',
        createdAt: '2025-01-17T11:45:00Z',
    },
];
// ─────────────────────────────────────────────────────────────────────────────

const font = 'Instrument Sans, sans-serif';

const StatusBadge = ({ status }) => {
    const map = {
        accepted: { icon: <CheckCircle size={12} />, color: '#3D3D3D', bg: '#F8F8FA', border: '#D1D1D1' },
        rejected: { icon: <XCircle size={12} />,    color: '#888888', bg: '#F8F8FA', border: '#D1D1D1' },
        pending:  { icon: <Clock size={12} />,      color: '#5D5D5D', bg: '#F8F8FA', border: '#D1D1D1' },
    };
    const s = map[status] || map.pending;
    return (
        <span
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium capitalize"
            style={{ color: s.color, backgroundColor: s.bg, border: `1px solid ${s.border}`, fontFamily: font }}
        >
            {s.icon} {status}
        </span>
    );
};

const ActionBtn = ({ label, onClick, hoverBg, fullWidth }) => (
    <button
        onClick={onClick}
        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 ${fullWidth ? 'flex-1' : ''}`}
        style={{ color: '#454545', backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', fontFamily: font }}
        onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = hoverBg;
            e.currentTarget.style.color = '#FFFFFF';
            e.currentTarget.style.borderColor = hoverBg;
        }}
        onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = '#F8F8FA';
            e.currentTarget.style.color = '#454545';
            e.currentTarget.style.borderColor = '#D1D1D1';
        }}
    >
        {label}
    </button>
);

const ApplyPage = () => {
    const [applies, setApplies] = useState(DUMMY_APPLIES);

    const handleDelete = (id) => {
        setApplies(prev => prev.filter(a => a._id !== id));
    };

    const handleStatus = (id, status) => {
        setApplies(prev =>
            prev.map(a => a._id === id ? { ...a, status } : a)
        );
    };

    const stats = [
        { label: 'Total',    value: applies.length },
        { label: 'Accepted', value: applies.filter(a => a.status === 'accepted').length },
        { label: 'Pending',  value: applies.filter(a => a.status === 'pending').length },
    ];

    return (
        <div
            className="flex-1 min-h-screen overflow-y-auto"
            style={{ backgroundColor: '#F8F8FA', fontFamily: font }}
        >
            <div className="p-5 sm:p-7 lg:p-10 max-w-6xl mx-auto">

                {/* Header */}
                <div className="mb-7">
                    <h1
                        className="text-2xl sm:text-3xl font-medium"
                        style={{ color: '#171717', letterSpacing: '-0.04em' }}
                    >
                        Applications
                    </h1>
                    <p className="text-sm mt-1" style={{ color: '#6D6D6D' }}>
                        Review and manage incoming applicants
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-7">
                    {stats.map(s => (
                        <div
                            key={s.label}
                            className="rounded-xl p-4 sm:p-5"
                            style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1' }}
                        >
                            <div className="text-2xl sm:text-3xl font-medium" style={{ color: '#171717', letterSpacing: '-0.05em' }}>
                                {s.value}
                            </div>
                            <div className="text-xs sm:text-sm mt-0.5" style={{ color: '#888888' }}>
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty state */}
                {applies.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-24">
                        <div
                            className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                            style={{ backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1' }}
                        >
                            <Briefcase size={36} style={{ color: '#B0B0B0' }} />
                        </div>
                        <h3 className="text-lg font-medium" style={{ color: '#171717' }}>No applications found</h3>
                        <p className="text-sm mt-1.5" style={{ color: '#6D6D6D' }}>All caught up — nothing to review.</p>
                    </div>
                )}

                {/* Desktop Table */}
                {applies.length > 0 && (
                    <>
                        <div
                            className="hidden md:block rounded-xl overflow-hidden"
                            style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1' }}
                        >
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse min-w-[680px]">
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid #D1D1D1', backgroundColor: '#F8F8FA' }}>
                                            {['Applicant', 'Course / Role', 'Date Applied', 'Status', ''].map((h, i) => (
                                                <th
                                                    key={i}
                                                    className="px-5 py-3.5 text-xs font-medium tracking-widest uppercase"
                                                    style={{ color: '#888888' }}
                                                >
                                                    {h}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {applies.map((app, idx) => (
                                            <tr
                                                key={app._id}
                                                style={{ borderBottom: idx !== applies.length - 1 ? '1px solid #D1D1D1' : 'none' }}
                                                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F8F8FA'}
                                                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                                            >
                                                {/* Applicant */}
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 uppercase"
                                                            style={{ backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', color: '#3D3D3D' }}
                                                        >
                                                            {app.firstName[0]}{app.lastName[0]}
                                                        </div>
                                                        <div>
                                                            <div className="text-sm font-medium" style={{ color: '#171717' }}>
                                                                {app.firstName} {app.lastName}
                                                            </div>
                                                            <div className="flex items-center gap-1 mt-0.5">
                                                                <Mail size={11} style={{ color: '#B0B0B0' }} />
                                                                <span className="text-xs truncate max-w-[160px]" style={{ color: '#888888' }}>
                                                                    {app.email}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Course */}
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <Briefcase size={14} style={{ color: '#B0B0B0' }} />
                                                        <span className="text-sm" style={{ color: '#454545' }}>{app.course}</span>
                                                    </div>
                                                </td>

                                                {/* Date */}
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <Calendar size={14} style={{ color: '#B0B0B0' }} />
                                                        <span className="text-sm" style={{ color: '#454545' }}>
                                                            {new Date(app.createdAt).toLocaleDateString(undefined, {
                                                                year: 'numeric', month: 'short', day: 'numeric'
                                                            })}
                                                        </span>
                                                    </div>
                                                </td>

                                                {/* Status */}
                                                <td className="px-5 py-4">
                                                    <StatusBadge status={app.status} />
                                                </td>

                                                {/* Actions */}
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <ActionBtn label="Accept" onClick={() => handleStatus(app._id, 'accepted')} hoverBg="#171717" />
                                                        <ActionBtn label="Reject" onClick={() => handleStatus(app._id, 'rejected')} hoverBg="#4F4F4F" />
                                                        <div style={{ width: '1px', height: '20px', backgroundColor: '#D1D1D1', margin: '0 2px' }} />
                                                        <button
                                                            onClick={() => handleDelete(app._id)}
                                                            className="p-1.5 rounded-md transition-all duration-150"
                                                            style={{ color: '#B0B0B0', border: '1px solid transparent' }}
                                                            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#171717'; e.currentTarget.style.color = '#FFFFFF'; }}
                                                            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#B0B0B0'; }}
                                                        >
                                                            <Trash2 size={15} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Mobile Cards */}
                        <div className="md:hidden space-y-3">
                            {applies.map(app => (
                                <div
                                    key={app._id}
                                    className="rounded-xl p-4"
                                    style={{ backgroundColor: '#FFFFFF', border: '1px solid #D1D1D1' }}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold uppercase shrink-0"
                                                style={{ backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1', color: '#3D3D3D' }}
                                            >
                                                {app.firstName[0]}{app.lastName[0]}
                                            </div>
                                            <div>
                                                <div className="font-medium text-sm" style={{ color: '#171717' }}>
                                                    {app.firstName} {app.lastName}
                                                </div>
                                                <div className="text-xs mt-0.5 flex items-center gap-1" style={{ color: '#888888' }}>
                                                    <Mail size={11} style={{ color: '#B0B0B0' }} />
                                                    <span className="truncate max-w-[180px]">{app.email}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <StatusBadge status={app.status} />
                                    </div>

                                    <div
                                        className="mt-3 pt-3 flex flex-wrap gap-3 text-xs"
                                        style={{ borderTop: '1px solid #D1D1D1', color: '#6D6D6D' }}
                                    >
                                        <span className="flex items-center gap-1.5">
                                            <Briefcase size={12} style={{ color: '#B0B0B0' }} /> {app.course}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Calendar size={12} style={{ color: '#B0B0B0' }} />
                                            {new Date(app.createdAt).toLocaleDateString(undefined, {
                                                year: 'numeric', month: 'short', day: 'numeric'
                                            })}
                                        </span>
                                    </div>

                                    <div className="mt-3 flex items-center gap-2">
                                        <ActionBtn label="Accept" onClick={() => handleStatus(app._id, 'accepted')} hoverBg="#171717" fullWidth />
                                        <ActionBtn label="Reject" onClick={() => handleStatus(app._id, 'rejected')} hoverBg="#4F4F4F" fullWidth />
                                        <button
                                            onClick={() => handleDelete(app._id)}
                                            className="p-2 rounded-md transition-all duration-150 shrink-0"
                                            style={{ color: '#B0B0B0', border: '1px solid #D1D1D1' }}
                                            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#171717'; e.currentTarget.style.color = '#FFFFFF'; e.currentTarget.style.borderColor = '#171717'; }}
                                            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#B0B0B0'; e.currentTarget.style.borderColor = '#D1D1D1'; }}
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ApplyPage;