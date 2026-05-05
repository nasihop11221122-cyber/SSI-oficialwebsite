import React from 'react'
import { useState } from 'react'
import { Button } from '../components/common/Button'
import { CertificateForm } from '../components/forms/CertificateForm'
import Modal from '../components/common/Modal'
import toast from 'react-hot-toast'
import { useEffect } from 'react'
import SkeletonModal from '../components/common/SkeletonModal'
import api from '../services/api'
import { Edit, Search, Trash2 } from 'lucide-react'


const CertificatePage = () => {
    const [openModal, setOpenModal] = useState(false)
    const [certificates, setCertificates] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [mode, setMode] = useState("create")
    const [selectedCertificate, setSelectedCertificate] = useState(null);

    const fetchCertificates = async () => {
        try {
            setIsLoading(true)
            const response = await api.get('/api/certificate');
            // console.log(response.data);
            // await new Promise(resolve => setTimeout(resolve, 1200));
            setCertificates(response.data.certificates)
            toast.success(response.data.msg)
            setIsLoading(false)

        }
        catch (error) {
            toast.error(error.message)
            setIsLoading(false)
        }
    }
    useEffect(() => {
        fetchCertificates();
    }, []);


    const handleCreate = () => {
        setMode('create');
        setSelectedCertificate(null)
        setOpenModal(true)
    }


    const handleEdit = async (certificate) => {
        setMode('edit')
        setSelectedCertificate(certificate)
        console.log(certificate, 'selected certificate for edit');
        setOpenModal(true)
    }

    const handleDelete = async (id) => {
        try {
            const res = await api.delete(`/api/certificate/${id}`);
            toast.success(res.data.msg);
            fetchCertificates();
        }
        catch (error) {
            toast.error(error.message)
        }
    }



    if (isLoading) {
        return (
            <SkeletonModal
                gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                count={6} />
        );
    }




    return (
        <>
            <section className='w-full h-auto p-4 sm:p-6'>
                <div className='max-w-3xl p-6'>
                    <h1 className='text-3xl font-bold mb-4'>Certificates Management</h1>

                    <Button onClick={handleCreate}
                        child="Create Certificate" />
                </div>

                <main>
                    {/* Certificate list and management UI goes here */}
                    {/* Certificates Grid */}
                    {certificates?.length === 0 ? (
                        <div className="text-center py-20 bg-cyan-50/50 rounded-3xl border border-dashed border-cyan-200">
                            <Search className="mx-auto h-12 w-12 text-cyan-300 mb-4" />
                            <h3 className="text-lg font-medium text-cyan-900">No Certificates created yet</h3>
                        </div>
                    ) : (
                        <div className="w-full h-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8 my-4">
                            {certificates?.map((certificate) => (
                                <div
                                    key={certificate._id}
                                    className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-cyan-100 shadow-sm hover:shadow-xl hover:shadow-cyan-900/10 hover:-translate-y-1.5 transition-all duration-400 ease-out"
                                >
                                    {/* Card Image / Thumbnail Area */}
                                    {/* <div className="relative h-48 w-full overflow-hidden bg-cyan-50">
                                        <img
                                            src={certificate.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                                            alt={certificate.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />

                                        
                                        <div className="absolute inset-0 bg-cyan-900/10 group-hover:bg-transparent transition-colors duration-300"></div>
                                    </div> */}

                                    {/* Card Content Area */}
                                    <div className="p-5 flex-1 flex flex-col">

                                        {/* Title & Instructor */}
                                        <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2 group-hover:text-cyan-700 transition-colors line-clamp-2">
                                            {certificate.stdName}
                                        </h3>
                                        <p>
                                            {certificate.desc
                                                ? certificate.desc.length > 100
                                                    ? certificate.desc.substring(0, 100) + '...'
                                                    : certificate.desc
                                                : "No description available"}
                                        </p>

                                        {/* Spacer to push bottom section down */}
                                        <div className="flex-1"></div>

                                        {/* Course Metadata */}
                                        <div className="flex items-center gap-4 py-4 border-t border-cyan-50 text-sm text-gray-600">
                                            <div className="flex items-center gap-1.5">
                                                <span>{certificate.code}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 py-4 border-t border-cyan-50 text-sm text-gray-600">
                                            <div className="flex items-center gap-1.5">
                                                <span>{certificate.ceoName}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 py-4 border-t border-cyan-50 text-sm text-gray-600">
                                            <div className="flex items-center gap-1.5">
                                                <span>{certificate.date}</span>
                                            </div>
                                        </div>

                                        {/* Footer: Price & Actions */}
                                        <div className="flex items-center justify-between pt-2">

                                            <div className="flex items-center gap-2">
                                                <Button
                                                    className="p-2.5 rounded-md bg-cyan-50 hover:bg-cyan-600 text-gray-400 hover:text-white transition-all duration-300 shadow-sm hover:shadow-cyan-600/30"
                                                    title="Edit Certificate"
                                                    icon={Edit}
                                                    onClick={() => handleEdit(certificate)}
                                                />

                                                <Button
                                                    onClick={() => handleDelete(certificate._id)}
                                                    className="p-1.5 text-gray-400 hover:text-white hover:bg-red-500 rounded-md transition-all"
                                                    title="Delete Certificate"
                                                    icon={Trash2}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                </main>


                <Modal
                    isOpen={openModal}
                    onClose={() => setOpenModal(false)}
                    title={mode === 'create' ? 'Create Certificate' : 'Edit Certificate'}>


                    <CertificateForm
                        mode={mode}
                        initialData={selectedCertificate}
                        closeModal={() => setOpenModal(false)}
                        refreshCertificates={fetchCertificates} />
                </Modal>
            </section>
        </>
    )
}

export default CertificatePage