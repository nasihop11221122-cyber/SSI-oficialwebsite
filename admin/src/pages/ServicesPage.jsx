import React from 'react'
import { useState } from 'react'
import { Button } from '../components/common/Button'
import { ServiceForm } from '../components/forms/ServiceForm'
import Modal from '../components/common/Modal'
import toast from 'react-hot-toast'
import { useEffect } from 'react'
import SkeletonModal from '../components/common/SkeletonModal'
import api from '../services/api'
import { Edit, Search, Trash2 } from 'lucide-react'


const ServicesPage = () => {
    const [openModal, setOpenModal] = useState(false)
    const [services, setServices] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [mode, setMode] = useState("create")
    const [selectedService, setSelectedService] = useState(null);

    const fetchServices = async () => {
        try {
            setIsLoading(true)
            const response = await api.get('/api/services');
            console.log(response.data);
            // await new Promise(resolve => setTimeout(resolve, 1200));
            setServices(response.data.AllServices)
            toast.success(response.data.msg)
            setIsLoading(false)

        }
        catch (error) {
            toast.error(error.message)
            setIsLoading(false)
        }
    }
    useEffect(() => {
        fetchServices();
    }, []);


    const handleCreate = () => {
        setMode('create');
        setSelectedService(null)
        setOpenModal(true)
    }


    const handleEdit = async (service) => {
        setMode('edit')
        setSelectedService(service)
        console.log(service, 'selected service for edit');
        setOpenModal(true)
    }

    const handleDelete = async (id) => {
        try {
            const res = await api.delete(`/api/services/${id}`);
            toast.success(res.data.msg);
            fetchServices();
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
                    <h1 className='text-3xl font-bold mb-4'>Services Management</h1>

                    <Button onClick={handleCreate}
                        child="Create Service" />
                </div>

                <main>
                    {/* Course list and management UI goes here */}
                    {/* Courses Grid */}
                    {services?.length === 0 ? (
                        <div className="text-center py-20 bg-cyan-50/50 rounded-3xl border border-dashed border-cyan-200">
                            <Search className="mx-auto h-12 w-12 text-cyan-300 mb-4" />
                            <h3 className="text-lg font-medium text-cyan-900">No Services created yet</h3>
                        </div>
                    ) : (
                        <div className="w-full h-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8 my-4">
                            {services?.map((service) => (
                                <div
                                    key={service._id}
                                    className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-cyan-100 shadow-sm hover:shadow-xl hover:shadow-cyan-900/10 hover:-translate-y-1.5 transition-all duration-400 ease-out"
                                >
                                    {/* Card Image / Thumbnail Area */}
                                    <div className="relative h-48 w-full overflow-hidden bg-cyan-50">
                                        <img
                                            src={service.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                                            alt={service.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />

                                        {/* Overlay gradient for text readability */}
                                        <div className="absolute inset-0 bg-cyan-900/10 group-hover:bg-transparent transition-colors duration-300"></div>
                                    </div>

                                    {/* Card Content Area */}
                                    <div className="p-5 flex-1 flex flex-col">

                                        {/* Title & Instructor */}
                                        <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2 group-hover:text-cyan-700 transition-colors line-clamp-2">
                                            {service.title}
                                        </h3>
                                        <p>
                                            {service.desc
                                                ? service.desc.length > 100
                                                    ? service.desc.substring(0, 100) + '...'
                                                    : service.desc
                                                : "No description available"}
                                        </p>

                                        {/* Spacer to push bottom section down */}
                                        <div className="flex-1"></div>

                                        {/* Course Metadata */}
                                        <div className="flex items-center gap-4 py-4 border-t border-cyan-50 text-sm text-gray-600">
                                            <div className="flex items-center gap-1.5">
                                                <span>{service.tags[0]}</span>
                                            </div>
                                        </div>

                                        {/* Footer: Price & Actions */}
                                        <div className="flex items-center justify-between pt-2">

                                            <div className="flex items-center gap-2">
                                                <Button
                                                    className="p-2.5 rounded-md bg-cyan-50 hover:bg-cyan-600 text-gray-400 hover:text-white transition-all duration-300 shadow-sm hover:shadow-cyan-600/30"
                                                    title="Edit service"
                                                    icon={Edit}
                                                    onClick={() => handleEdit(service)}
                                                />

                                                <Button
                                                    onClick={() => handleDelete(service._id)}
                                                    className="p-1.5 text-gray-400 hover:text-white hover:bg-red-500 rounded-md transition-all"
                                                    title="Delete service"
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
                    title={mode === 'create' ? 'Create Service' : 'Edit Service'}>


                    <ServiceForm
                        mode={mode}
                        initialData={selectedService}
                        closeModal={() => setOpenModal(false)}
                        refreshServices={fetchServices} />
                </Modal>
            </section>
        </>
    )
}

export default ServicesPage