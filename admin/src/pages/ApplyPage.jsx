import React, { useState, useEffect } from 'react';
import { Edit2, Trash2, Mail, Calendar, Briefcase, User, MoreVertical, Clock, XCircle, Check, CheckCircle } from 'lucide-react';
import api from '../services/api.js'
import toast from 'react-hot-toast'
import { Button } from '../components/common/Button.jsx';
import SkeletonTable from '../components/common/SkeletonTable.jsx';

const ApplyPage = () => {
    const [applies, setApplies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);


    // Simulate fetching data from an response API
    const fetchApplies = async () => {
        try {
            setIsLoading(true);

            const response = await api.get('/api/apply');
            console.log(response.data);

            // Simulate network delay for realistic effect
            await new Promise(resolve => setTimeout(resolve, 1200));
            setApplies(response.data.applyData);
            toast.success(response.data.msg)
            setIsLoading(false);
        }
        catch (error) {
            toast.error(error.message);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchApplies();
    }, []);

    // --- Loading State for skeloton structure ---
    if (isLoading) {
        return (
            <SkeletonTable
                gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                count={4} />
        );
    }

    // here will be helper functions and handlers...
    const handleDelete = async (userId) => {
        try {
            const res = await api.delete(`/api/apply/${userId}`);
            toast.success(res.data.msg)

            fetchApplies();
        }
        catch (error) {
            toast.error(error.message)
        }

    }

    const handleStatus = async (applyId, status) => {
        try {
            const resp = await api.put(`/api/apply/status/${applyId}`, { status });
            toast.success(resp.data.msg)

            // updating UI imediatly...
            setApplies(prev => prev.map(apply => apply._id === applyId ? { ...apply, status: status } : apply)
            )


        }
        catch (error) {
            toast.error(error.message)
        }
    }

    // if data is not found then...
    if (applies?.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 animate-in fade-in zoom-in duration-500">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Briefcase size={40} className="text-gray-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700">No applications found</h3>
                <p className="text-sm mt-2">All caught up! There are no pending applies to review.</p>
            </div>
        );
    }



    return (
        <>
            <div className="w-full h-full p-4 sm:p-6 overflow-y-auto max-h-full scrollbar-hide">

                {/* Table Wrapper */}
                <div className="overflow-x-auto bg-white rounded-xl shadow-lg border border-cyan-100">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-gradient-to-r from-cyan-600 to-cyan-700 text-white shadow-sm">
                                <th className="p-4 font-semibold text-sm tracking-wide rounded-tl-xl">Applicant</th>
                                <th className="p-4 font-semibold text-sm tracking-wide">Course / Role</th>
                                <th className="p-4 font-semibold text-sm tracking-wide">Date Applied</th>
                                <th className="p-4 font-semibold text-sm tracking-wide">Status</th>
                                <th className="p-4 font-semibold text-sm tracking-wide text-right rounded-tr-xl">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {applies?.map((app) => (
                                <tr
                                    key={app._id}
                                    className="group hover:bg-cyan-50/50 transition-colors duration-200"
                                >
                                    {/* Applicant Column */}
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold shadow-sm border border-cyan-200 shrink-0 uppercase">
                                                {app.firstName[0]}{app.lastName[0]}
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-800 group-hover:text-cyan-700 transition-colors">
                                                    {app.firstName} {app.lastName}
                                                </div>
                                                <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
                                                    <Mail size={12} className="text-cyan-400" />
                                                    <span className="truncate max-w-[150px] sm:max-w-[200px]">{app.email}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Course Column */}
                                    <td className="p-4">
                                        <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                                            <Briefcase size={16} className="text-cyan-600/70" />
                                            {app.course}
                                        </div>
                                    </td>

                                    {/* Date Column */}
                                    <td className="p-4">
                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <Calendar size={16} className="text-cyan-600/70" />
                                            {new Date(app.createdAt).toLocaleDateString(undefined, {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </div>
                                    </td>

                                    {/* Status Column */}
                                    <td className="p-4">
                                        <div className={`
                                        flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold w-fit border
                                        ${app.status === "accepted" ? "bg-green-50 text-green-700 border-green-200" :
                                                app.status === "rejected" ? "bg-red-50 text-red-700 border-red-200" :
                                                    "bg-yellow-50 text-yellow-700 border-yellow-200"}
                                    `}>
                                            {app.status === "accepted" && <CheckCircle size={14} />}
                                            {app.status === "rejected" && <XCircle size={14} />}
                                            {app.status === "pending" && <Clock size={14} />}
                                            <span className="capitalize">{app.status}</span>
                                        </div>
                                    </td>

                                    {/* Actions Column */}
                                    <td className="p-4">
                                        <div className="flex items-center justify-end gap-2">
                                            {/* Using mock Button components mapped to your prop structure */}
                                            <Button
                                                onClick={() => handleStatus(app._id, 'accepted')}
                                                className="px-3 py-1.5 text-xs font-medium text-green-800 hover:text-white bg-green-50 hover:bg-green-600 rounded-md border border-green-200 hover:border-transparent transition-all"
                                                title="Accept Application"
                                                child="Accept"
                                            />
                                            <Button
                                                onClick={() => handleStatus(app._id, 'rejected')}
                                                className="px-3 py-1.5 text-xs font-medium text-red-800 hover:text-white bg-red-50 hover:bg-red-600 rounded-md border border-red-200 hover:border-transparent transition-all"
                                                title="Reject Application"
                                                child="Reject"
                                            />
                                            <div className="w-px h-6 bg-gray-200 mx-1"></div>
                                            <Button
                                                onClick={() => handleDelete(app._id)}
                                                className="p-1.5 text-gray-400 hover:text-white hover:bg-red-500 rounded-md transition-all"
                                                title="Delete Application"
                                                icon={Trash2}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )

}

export default ApplyPage