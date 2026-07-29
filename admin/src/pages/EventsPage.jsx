import React from 'react'
import { useState } from 'react'
import { Button } from '../components/common/Button'
import { EventForm } from '../components/forms/EventForm'
import Modal from '../components/common/Modal'

const EventsPage = () => {
    const [openModal, setOpenModal] = useState(false)

    return (
        <>
            <section className='w-full h-auto p-4 sm:p-6'>
                <div className='max-w-3xl p-6'>
                    <h1 className='text-3xl font-bold mb-4'>Events Management</h1>

                    <Button onClick={() => setOpenModal(true)}
                        child="Create Event" />
                </div>

                <main>
                    {/* Course list and management UI goes here */}
                </main>


                <Modal
                    isOpen={openModal}
                    onClose={() => setOpenModal(false)}
                    title="Create Event">

                    <EventForm />
                </Modal>
            </section>
        </>
    )
}

export default EventsPage