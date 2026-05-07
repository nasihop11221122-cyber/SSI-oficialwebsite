// import React from 'react'
// import { useState } from 'react'
// import { Button } from '../components/common/Button'
// import { CertificateForm } from '../components/forms/CertificateForm'
// import Modal from '../components/common/Modal'
// import toast from 'react-hot-toast'
// import { useEffect } from 'react'
// import SkeletonModal from '../components/common/SkeletonModal'
// import api from '../services/api'
// import { Edit, Search, Trash2 } from 'lucide-react'


// const CertificatePage = () => {
//     const [openModal, setOpenModal] = useState(false)
//     const [certificates, setCertificates] = useState(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [searchQuery, setSearchQuery] = useState('');
//     const [mode, setMode] = useState("create")
//     const [selectedCertificate, setSelectedCertificate] = useState(null);

//     const fetchCertificates = async () => {
//         try {
//             setIsLoading(true)
//             const response = await api.get('/api/certificate');
//             // console.log(response.data);
//             // await new Promise(resolve => setTimeout(resolve, 1200));
//             setCertificates(response.data.certificates)
//             toast.success(response.data.msg)
//             setIsLoading(false)

//         }
//         catch (error) {
//             toast.error(error.message)
//             setIsLoading(false)
//         }
//     }
//     useEffect(() => {
//         fetchCertificates();
//     }, []);


//     const handleCreate = () => {
//         setMode('create');
//         setSelectedCertificate(null)
//         setOpenModal(true)
//     }


//     const handleEdit = async (certificate) => {
//         setMode('edit')
//         setSelectedCertificate(certificate)
//         console.log(certificate, 'selected certificate for edit');
//         setOpenModal(true)
//     }

//     const handleDelete = async (id) => {
//         try {
//             const res = await api.delete(`/api/certificate/${id}`);
//             toast.success(res.data.msg);
//             fetchCertificates();
//         }
//         catch (error) {
//             toast.error(error.message)
//         }
//     }



//     if (isLoading) {
//         return (
//             <SkeletonModal
//                 gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
//                 count={6} />
//         );
//     }




//     return (
//         <>
//             <section className='w-full h-auto p-4 sm:p-6'>
//                 <div className='max-w-3xl p-6'>
//                     <h1 className='text-3xl font-bold mb-4'>Certificates Management</h1>

//                     <Button onClick={handleCreate}
//                         child="Create Certificate" />
//                 </div>

//                 <main>
//                     {/* Certificate list and management UI goes here */}
//                     {/* Certificates Grid */}
//                     {certificates?.length === 0 ? (
//                         <div className="text-center py-20 bg-cyan-50/50 rounded-3xl border border-dashed border-cyan-200">
//                             <Search className="mx-auto h-12 w-12 text-cyan-300 mb-4" />
//                             <h3 className="text-lg font-medium text-cyan-900">No Certificates created yet</h3>
//                         </div>
//                     ) : (
//                         <div className="w-full h-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8 my-4">
//                             {certificates?.map((certificate) => (
//                                 <div
//                                     key={certificate._id}
//                                     className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-cyan-100 shadow-sm hover:shadow-xl hover:shadow-cyan-900/10 hover:-translate-y-1.5 transition-all duration-400 ease-out"
//                                 >
//                                     {/* Card Image / Thumbnail Area */}
//                                     {/* <div className="relative h-48 w-full overflow-hidden bg-cyan-50">
//                                         <img
//                                             src={certificate.image || 'https://via.placeholder.com/400x300?text=No+Image'}
//                                             alt={certificate.title}
//                                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
//                                         />

                                        
//                                         <div className="absolute inset-0 bg-cyan-900/10 group-hover:bg-transparent transition-colors duration-300"></div>
//                                     </div> */}

//                                     {/* Card Content Area */}
//                                     <div className="p-5 flex-1 flex flex-col">

//                                         {/* Title & Instructor */}
//                                         <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2 group-hover:text-cyan-700 transition-colors line-clamp-2">
//                                             {certificate.stdName}
//                                         </h3>
//                                         <p>
//                                             {certificate.desc
//                                                 ? certificate.desc.length > 100
//                                                     ? certificate.desc.substring(0, 100) + '...'
//                                                     : certificate.desc
//                                                 : "No description available"}
//                                         </p>

//                                         {/* Spacer to push bottom section down */}
//                                         <div className="flex-1"></div>

//                                         {/* Course Metadata */}
//                                         <div className="flex items-center gap-4 py-4 border-t border-cyan-50 text-sm text-gray-600">
//                                             <div className="flex items-center gap-1.5">
//                                                 <span>{certificate.code}</span>
//                                             </div>
//                                         </div>
//                                         <div className="flex items-center gap-4 py-4 border-t border-cyan-50 text-sm text-gray-600">
//                                             <div className="flex items-center gap-1.5">
//                                                 <span>{certificate.ceoName}</span>
//                                             </div>
//                                         </div>
//                                         <div className="flex items-center gap-4 py-4 border-t border-cyan-50 text-sm text-gray-600">
//                                             <div className="flex items-center gap-1.5">
//                                                 <span>{certificate.date}</span>
//                                             </div>
//                                         </div>

//                                         {/* Footer: Price & Actions */}
//                                         <div className="flex items-center justify-between pt-2">

//                                             <div className="flex items-center gap-2">
//                                                 <Button
//                                                     className="p-2.5 rounded-md bg-cyan-50 hover:bg-cyan-600 text-gray-400 hover:text-white transition-all duration-300 shadow-sm hover:shadow-cyan-600/30"
//                                                     title="Edit Certificate"
//                                                     icon={Edit}
//                                                     onClick={() => handleEdit(certificate)}
//                                                 />

//                                                 <Button
//                                                     onClick={() => handleDelete(certificate._id)}
//                                                     className="p-1.5 text-gray-400 hover:text-white hover:bg-red-500 rounded-md transition-all"
//                                                     title="Delete Certificate"
//                                                     icon={Trash2}
//                                                 />
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     )}

//                 </main>


//                 <Modal
//                     isOpen={openModal}
//                     onClose={() => setOpenModal(false)}
//                     title={mode === 'create' ? 'Create Certificate' : 'Edit Certificate'}>


//                     <CertificateForm
//                         mode={mode}
//                         initialData={selectedCertificate}
//                         closeModal={() => setOpenModal(false)}
//                         refreshCertificates={fetchCertificates} />
//                 </Modal>
//             </section>
//         </>
//     )
// }

// export default CertificatePage











































import React, { useState, useEffect } from 'react'
import { Button } from '../components/common/Button'
import { CertificateForm } from '../components/forms/CertificateForm'
import Modal from '../components/common/Modal'
import toast from 'react-hot-toast'
import SkeletonModal from '../components/common/SkeletonModal'
import api from '../services/api'
import { Edit, Search, Trash2, Plus } from 'lucide-react'

const CertificatePage = () => {
    const [openModal, setOpenModal] = useState(false)
    const [certificates, setCertificates] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [mode, setMode] = useState('create')
    const [selectedCertificate, setSelectedCertificate] = useState(null)
    const [hoveredCard, setHoveredCard] = useState(null)
    const [hoveredBtn, setHoveredBtn] = useState(null)

    const fetchCertificates = async () => {
        try {
            setIsLoading(true)
            const response = await api.get('/api/certificate')
            setCertificates(response.data.certificates)
            toast.success(response.data.msg)
            setIsLoading(false)
        } catch (error) {
            toast.error(error.message)
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchCertificates()
    }, [])

    const handleCreate = () => {
        setMode('create')
        setSelectedCertificate(null)
        setOpenModal(true)
    }

    const handleEdit = async (certificate) => {
        setMode('edit')
        setSelectedCertificate(certificate)
        setOpenModal(true)
    }

    const handleDelete = async (id) => {
        try {
            const res = await api.delete(`/api/certificate/${id}`)
            toast.success(res.data.msg)
            fetchCertificates()
        } catch (error) {
            toast.error(error.message)
        }
    }

    const filtered = certificates?.filter(c =>
        c.stdName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.ceoName?.toLowerCase().includes(searchQuery.toLowerCase())
    )

    if (isLoading) {
        return (
            <SkeletonModal
                gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                count={6}
            />
        )
    }

    return (
        <div style={{width: "100%", backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: 'Instrument Sans, sans-serif' }}>
            <div className="flex-1 mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

                {/* ── Header ── */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
                    style={{ borderBottom: '1px solid #D1D1D1', paddingBottom: '1.5rem' }}>
                    <div>
                        <p style={{ fontSize: '12px', color: '#888888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                            Management
                        </p>
                        <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500, color: '#171717', letterSpacing: '-0.04em', margin: 0 }}>
                            Certificates
                        </h1>
                    </div>

                    <button
                        onClick={handleCreate}
                        onMouseEnter={() => setHoveredBtn('create')}
                        onMouseLeave={() => setHoveredBtn(null)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '8px',
                            padding: '10px 20px',
                            backgroundColor: hoveredBtn === 'create' ? '#171717' : '#FFFFFF',
                            color: hoveredBtn === 'create' ? '#FFFFFF' : '#454545',
                            border: hoveredBtn === 'create' ? '1px solid #171717' : '1px solid #D1D1D1',
                            borderRadius: '0.5rem',
                            fontSize: '14px', fontWeight: 500,
                            cursor: 'pointer', transition: 'all 0.2s ease',
                            fontFamily: 'Instrument Sans, sans-serif',
                            whiteSpace: 'nowrap'
                        }}>
                        <Plus size={15} />
                        New Certificate
                    </button>
                </div>

                {/* ── Search ── */}
                <div className="mb-6" style={{ position: 'relative', maxWidth: '360px' }}>
                    <Search
                        size={15}
                        style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0B0' }}
                    />
                    <input
                        type="text"
                        placeholder="Search certificates..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        style={{
                            width: '100%', padding: '9px 12px 9px 36px',
                            border: '1px solid #D1D1D1', borderRadius: '0.5rem',
                            backgroundColor: '#FFFFFF', color: '#454545',
                            fontSize: '14px', outline: 'none',
                            fontFamily: 'Instrument Sans, sans-serif',
                            boxSizing: 'border-box'
                        }}
                    />
                </div>

                {/* ── Count ── */}
                {certificates?.length > 0 && (
                    <p style={{ fontSize: '13px', color: '#888888', marginBottom: '1.25rem' }}>
                        {filtered?.length ?? 0} of {certificates.length} certificates
                    </p>
                )}

                {/* ── Empty State ── */}
                {filtered?.length === 0 ? (
                    <div style={{
                        textAlign: 'center', padding: '5rem 2rem',
                        backgroundColor: '#FFFFFF', border: '1px dashed #D1D1D1',
                        borderRadius: '0.75rem'
                    }}>
                        <div style={{
                            width: '48px', height: '48px', borderRadius: '50%',
                            backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 1rem'
                        }}>
                            <Search size={20} style={{ color: '#B0B0B0' }} />
                        </div>
                        <p style={{ fontSize: '15px', fontWeight: 500, color: '#3D3D3D', marginBottom: '4px' }}>
                            {searchQuery ? 'No results found' : 'No certificates yet'}
                        </p>
                        <p style={{ fontSize: '13px', color: '#888888' }}>
                            {searchQuery ? 'Try a different search term.' : 'Create your first certificate to get started.'}
                        </p>
                    </div>
                ) : (
                    /* ── Grid ── */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                        {filtered?.map(certificate => (
                            <div
                                key={certificate._id}
                                onMouseEnter={() => setHoveredCard(certificate._id)}
                                onMouseLeave={() => setHoveredCard(null)}
                                style={{
                                    backgroundColor: '#FFFFFF',
                                    border: hoveredCard === certificate._id ? '1px solid #B0B0B0' : '1px solid #D1D1D1',
                                    borderRadius: '0.75rem',
                                    overflow: 'hidden',
                                    display: 'flex', flexDirection: 'column',
                                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                                    boxShadow: hoveredCard === certificate._id ? '0 4px 16px rgba(0,0,0,0.06)' : 'none'
                                }}>

                                {/* Card Body */}
                                <div style={{ padding: '1.125rem 1.25rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>

                                    {/* Name */}
                                    <h3 style={{
                                        fontSize: '15px', fontWeight: 500, color: '#171717',
                                        letterSpacing: '-0.02em', margin: '0 0 6px',
                                        lineHeight: 1.3,
                                        display: '-webkit-box', WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical', overflow: 'hidden'
                                    }}>
                                        {certificate.stdName}
                                    </h3>

                                    {/* Description */}
                                    <p style={{ fontSize: '13px', color: '#6D6D6D', lineHeight: 1.5, margin: 0, flex: 1 }}>
                                        {certificate.desc
                                            ? certificate.desc.length > 90
                                                ? certificate.desc.substring(0, 90) + '…'
                                                : certificate.desc
                                            : 'No description available'}
                                    </p>
                                </div>

                                {/* Meta */}
                                <div style={{ padding: '0.75rem 1.25rem', borderTop: '1px solid #D1D1D1', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    <MetaRow label="Code" value={certificate.code} />
                                    <MetaRow label="CEO" value={certificate.ceoName} />
                                    <MetaRow label="Date" value={certificate.date} />
                                </div>

                                {/* Actions */}
                                <div style={{
                                    padding: '0.75rem 1.25rem',
                                    borderTop: '1px solid #D1D1D1',
                                    display: 'flex', gap: '8px'
                                }}>
                                    <ActionBtn
                                        icon={Edit}
                                        title="Edit"
                                        hoverKey={`edit-${certificate._id}`}
                                        hoveredBtn={hoveredBtn}
                                        setHoveredBtn={setHoveredBtn}
                                        onClick={() => handleEdit(certificate)}
                                    />
                                    <ActionBtn
                                        icon={Trash2}
                                        title="Delete"
                                        hoverKey={`del-${certificate._id}`}
                                        hoveredBtn={hoveredBtn}
                                        setHoveredBtn={setHoveredBtn}
                                        onClick={() => handleDelete(certificate._id)}
                                        danger
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ── Modal ── */}
            <Modal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                title={mode === 'create' ? 'Create Certificate' : 'Edit Certificate'}>
                <CertificateForm
                    mode={mode}
                    initialData={selectedCertificate}
                    closeModal={() => setOpenModal(false)}
                    refreshCertificates={fetchCertificates}
                />
            </Modal>
        </div>
    )
}

/* ── Small helpers ── */

const MetaRow = ({ label, value }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '11px', color: '#B0B0B0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
        <span style={{ fontSize: '13px', color: '#4F4F4F' }}>{value || '—'}</span>
    </div>
)

const ActionBtn = ({ icon: Icon, title, hoverKey, hoveredBtn, setHoveredBtn, onClick, danger }) => {
    const isHovered = hoveredBtn === hoverKey
    return (
        <button
            title={title}
            onClick={onClick}
            onMouseEnter={() => setHoveredBtn(hoverKey)}
            onMouseLeave={() => setHoveredBtn(null)}
            style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                padding: '6px 12px',
                backgroundColor: isHovered ? (danger ? '#171717' : '#171717') : '#F8F8FA',
                color: isHovered ? '#FFFFFF' : '#6D6D6D',
                border: isHovered ? '1px solid #171717' : '1px solid #D1D1D1',
                borderRadius: '0.375rem',
                fontSize: '12px', fontWeight: 500,
                cursor: 'pointer', transition: 'all 0.18s ease',
                fontFamily: 'Instrument Sans, sans-serif',
                flex: 1, justifyContent: 'center'
            }}>
            <Icon size={13} />
            {title}
        </button>
    )
}

export default CertificatePage