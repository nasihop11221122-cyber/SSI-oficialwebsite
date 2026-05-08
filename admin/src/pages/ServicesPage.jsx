// import React from 'react'
// import { useState } from 'react'
// import { Button } from '../components/common/Button'
// import { ServiceForm } from '../components/forms/ServiceForm'
// import Modal from '../components/common/Modal'
// import toast from 'react-hot-toast'
// import { useEffect } from 'react'
// import SkeletonModal from '../components/common/SkeletonModal'
// import api from '../services/api'
// import { Edit, Search, Trash2 } from 'lucide-react'


// const ServicesPage = () => {
//     const [openModal, setOpenModal] = useState(false)
//     const [services, setServices] = useState(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [searchQuery, setSearchQuery] = useState('');
//     const [mode, setMode] = useState("create")
//     const [selectedService, setSelectedService] = useState(null);

//     const fetchServices = async () => {
//         try {
//             setIsLoading(true)
//             const response = await api.get('/api/services');
//             console.log(response.data);
//             // await new Promise(resolve => setTimeout(resolve, 1200));
//             setServices(response.data.AllServices)
//             toast.success(response.data.msg)
//             setIsLoading(false)

//         }
//         catch (error) {
//             toast.error(error.message)
//             setIsLoading(false)
//         }
//     }
//     useEffect(() => {
//         fetchServices();
//     }, []);


//     const handleCreate = () => {
//         setMode('create');
//         setSelectedService(null)
//         setOpenModal(true)
//     }


//     const handleEdit = async (service) => {
//         setMode('edit')
//         setSelectedService(service)
//         console.log(service, 'selected service for edit');
//         setOpenModal(true)
//     }

//     const handleDelete = async (id) => {
//         try {
//             const res = await api.delete(`/api/services/${id}`);
//             toast.success(res.data.msg);
//             fetchServices();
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
//                     <h1 className='text-3xl font-bold mb-4'>Services Management</h1>

//                     <Button onClick={handleCreate}
//                         child="Create Service" />
//                 </div>

//                 <main>
//                     {/* Course list and management UI goes here */}
//                     {/* Courses Grid */}
//                     {services?.length === 0 ? (
//                         <div className="text-center py-20 bg-cyan-50/50 rounded-3xl border border-dashed border-cyan-200">
//                             <Search className="mx-auto h-12 w-12 text-cyan-300 mb-4" />
//                             <h3 className="text-lg font-medium text-cyan-900">No Services created yet</h3>
//                         </div>
//                     ) : (
//                         <div className="w-full h-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8 my-4">
//                             {services?.map((service) => (
//                                 <div
//                                     key={service._id}
//                                     className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-cyan-100 shadow-sm hover:shadow-xl hover:shadow-cyan-900/10 hover:-translate-y-1.5 transition-all duration-400 ease-out"
//                                 >
//                                     {/* Card Image / Thumbnail Area */}
//                                     <div className="relative h-48 w-full overflow-hidden bg-cyan-50">
//                                         <img
//                                             src={service.image || 'https://via.placeholder.com/400x300?text=No+Image'}
//                                             alt={service.title}
//                                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
//                                         />

//                                         {/* Overlay gradient for text readability */}
//                                         <div className="absolute inset-0 bg-cyan-900/10 group-hover:bg-transparent transition-colors duration-300"></div>
//                                     </div>

//                                     {/* Card Content Area */}
//                                     <div className="p-5 flex-1 flex flex-col">

//                                         {/* Title & Instructor */}
//                                         <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2 group-hover:text-cyan-700 transition-colors line-clamp-2">
//                                             {service.title}
//                                         </h3>
//                                         <p>
//                                             {service.desc
//                                                 ? service.desc.length > 100
//                                                     ? service.desc.substring(0, 100) + '...'
//                                                     : service.desc
//                                                 : "No description available"}
//                                         </p>

//                                         {/* Spacer to push bottom section down */}
//                                         <div className="flex-1"></div>

//                                         {/* Course Metadata */}
//                                         <div className="flex items-center gap-4 py-4 border-t border-cyan-50 text-sm text-gray-600">
//                                             <div className="flex items-center gap-1.5">
//                                                 <span>{service.tags[0]}</span>
//                                             </div>
//                                         </div>

//                                         {/* Footer: Price & Actions */}
//                                         <div className="flex items-center justify-between pt-2">

//                                             <div className="flex items-center gap-2">
//                                                 <Button
//                                                     className="p-2.5 rounded-md bg-cyan-50 hover:bg-cyan-600 text-gray-400 hover:text-white transition-all duration-300 shadow-sm hover:shadow-cyan-600/30"
//                                                     title="Edit service"
//                                                     icon={Edit}
//                                                     onClick={() => handleEdit(service)}
//                                                 />

//                                                 <Button
//                                                     onClick={() => handleDelete(service._id)}
//                                                     className="p-1.5 text-gray-400 hover:text-white hover:bg-red-500 rounded-md transition-all"
//                                                     title="Delete service"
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
//                     title={mode === 'create' ? 'Create Service' : 'Edit Service'}>


//                     <ServiceForm
//                         mode={mode}
//                         initialData={selectedService}
//                         closeModal={() => setOpenModal(false)}
//                         refreshServices={fetchServices} />
//                 </Modal>
//             </section>
//         </>
//     )
// }

// export default ServicesPage


















import React, { useState, useEffect } from 'react'
import { Button } from '../components/common/Button'
import { ServiceForm } from '../components/forms/ServiceForm'
import Modal from '../components/common/Modal'
import toast from 'react-hot-toast'
import SkeletonModal from '../components/common/SkeletonModal'
import api from '../services/api'
import { Edit, Search, Trash2, Plus } from 'lucide-react'

const font = 'Instrument Sans, sans-serif';

const ServicesPage = () => {
    const [openModal, setOpenModal] = useState(false)
    const [services, setServices] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [mode, setMode] = useState("create")
    const [selectedService, setSelectedService] = useState(null)
    const [hoveredBtn, setHoveredBtn] = useState(null)

    const fetchServices = async () => {
        try {
            setIsLoading(true)
            const response = await api.get('/api/services')
            setServices(response.data.AllServices)
            toast.success(response.data.msg)
            setIsLoading(false)
        } catch (error) {
            toast.error(error.message)
            setIsLoading(false)
        }
    }

    useEffect(() => { fetchServices() }, [])

    const handleCreate = () => { setMode('create'); setSelectedService(null); setOpenModal(true) }
    const handleEdit = (service) => { setMode('edit'); setSelectedService(service); setOpenModal(true) }
    const handleDelete = async (id) => {
        try {
            const res = await api.delete(`/api/services/${id}`)
            toast.success(res.data.msg)
            fetchServices()
        } catch (error) {
            toast.error(error.message)
        }
    }

    const filtered = services?.filter(s =>
        s.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.tags?.[0]?.toLowerCase().includes(searchQuery.toLowerCase())
    )

    if (isLoading) {
        return <SkeletonModal gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" count={6} />
    }

    return (
        <div style={{ width: '100%', backgroundColor: '#F8F8FA', minHeight: '100vh', fontFamily: font }}>
            <div className="mx-auto px-5 sm:px-7 lg:px-10 py-8 sm:py-10">

                {/* Header */}
                <div
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
                    style={{ borderBottom: '1px solid #D1D1D1', paddingBottom: '1.5rem' }}
                >
                    <div>
                        <p style={{ fontSize: '12px', color: '#888888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                            Management
                        </p>
                        <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 500, color: '#171717', letterSpacing: '-0.04em', margin: 0 }}>
                            Services
                        </h1>
                    </div>
                    <button
                        onClick={handleCreate}
                        onMouseEnter={() => setHoveredBtn('create')}
                        onMouseLeave={() => setHoveredBtn(null)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '8px',
                            padding: '10px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 500,
                            cursor: 'pointer', fontFamily: font, transition: 'all 0.15s', whiteSpace: 'nowrap',
                            backgroundColor: hoveredBtn === 'create' ? '#3D3D3D' : '#171717',
                            color: '#FFFFFF', border: '1px solid #171717'
                        }}>
                        <Plus size={15} /> Create Service
                    </button>
                </div>

                {/* Search + Count */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
                    <div style={{ position: 'relative', maxWidth: '360px', width: '100%' }}>
                        <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#B0B0B0' }} />
                        <input
                            type="text"
                            placeholder="Search services..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            style={{
                                width: '100%', padding: '9px 12px 9px 36px',
                                border: '1px solid #D1D1D1', borderRadius: '8px',
                                backgroundColor: '#FFFFFF', color: '#454545',
                                fontSize: '14px', outline: 'none',
                                fontFamily: font, boxSizing: 'border-box'
                            }}
                        />
                    </div>
                    {services?.length > 0 && (
                        <p style={{ fontSize: '13px', color: '#888888', whiteSpace: 'nowrap' }}>
                            {filtered?.length} of {services.length} services
                        </p>
                    )}
                </div>

                {/* Empty State */}
                {filtered?.length === 0 && (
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
                            {searchQuery ? 'No results found' : 'No services yet'}
                        </p>
                        <p style={{ fontSize: '13px', color: '#888888' }}>
                            {searchQuery ? 'Try a different search term.' : 'Create your first service to get started.'}
                        </p>
                    </div>
                )}

                {/* Grid */}
                {filtered?.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {filtered.map(service => (
                            <div
                                key={service._id}
                                style={{
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #D1D1D1',
                                    borderRadius: '0.75rem',
                                    overflow: 'hidden',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    transition: 'border-color 0.15s'
                                }}
                                onMouseEnter={e => e.currentTarget.style.borderColor = '#888888'}
                                onMouseLeave={e => e.currentTarget.style.borderColor = '#D1D1D1'}
                            >
                                {/* Image */}
                                <div style={{ height: '160px', overflow: 'hidden', backgroundColor: '#F8F8FA', flexShrink: 0 }}>
                                    <img
                                        src={service.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                                        alt={service.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                    />
                                </div>

                                {/* Content */}
                                <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <h3 style={{ fontSize: '14px', fontWeight: 500, color: '#171717', margin: '0 0 6px', lineHeight: 1.4 }}>
                                        {service.title}
                                    </h3>
                                    <p style={{ fontSize: '12px', color: '#6D6D6D', margin: '0 0 auto', lineHeight: 1.5 }}>
                                        {service.desc
                                            ? service.desc.length > 90 ? service.desc.substring(0, 90) + '…' : service.desc
                                            : 'No description available'}
                                    </p>

                                    {/* Tag + Actions */}
                                    <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #D1D1D1', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        {service.tags?.[0] && (
                                            <span style={{
                                                fontSize: '11px', color: '#4F4F4F',
                                                backgroundColor: '#F8F8FA', border: '1px solid #D1D1D1',
                                                borderRadius: '4px', padding: '2px 8px'
                                            }}>
                                                {service.tags[0]}
                                            </span>
                                        )}
                                        <div style={{ display: 'flex', gap: '6px', marginLeft: 'auto' }}>
                                            <button
                                                onClick={() => handleEdit(service)}
                                                onMouseEnter={() => setHoveredBtn(`edit-${service._id}`)}
                                                onMouseLeave={() => setHoveredBtn(null)}
                                                title="Edit"
                                                style={{
                                                    width: '30px', height: '30px', borderRadius: '6px',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    cursor: 'pointer', transition: 'all 0.15s',
                                                    backgroundColor: hoveredBtn === `edit-${service._id}` ? '#171717' : '#F8F8FA',
                                                    color: hoveredBtn === `edit-${service._id}` ? '#FFFFFF' : '#B0B0B0',
                                                    border: '1px solid #D1D1D1'
                                                }}>
                                                <Edit size={13} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(service._id)}
                                                onMouseEnter={() => setHoveredBtn(`del-${service._id}`)}
                                                onMouseLeave={() => setHoveredBtn(null)}
                                                title="Delete"
                                                style={{
                                                    width: '30px', height: '30px', borderRadius: '6px',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    cursor: 'pointer', transition: 'all 0.15s',
                                                    backgroundColor: hoveredBtn === `del-${service._id}` ? '#171717' : '#F8F8FA',
                                                    color: hoveredBtn === `del-${service._id}` ? '#FFFFFF' : '#B0B0B0',
                                                    border: '1px solid #D1D1D1'
                                                }}>
                                                <Trash2 size={13} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modal Popup */}
            <Modal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                title={mode === "edit" ? "Edit Service" : "Create Service"}
            >
                <ServiceForm
                    mode={mode}
                    initialData={selectedService}
                    closeModal={() => setOpenModal(false)}
                    refreshServices={fetchServices}
                />
            </Modal>
        </div>
    )
}

export default ServicesPage