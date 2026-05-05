import React from 'react'
import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../components/layout/AdminLayout'



// importing pages
import ApplyPage from '../pages/ApplyPage'
import CoursePage from '../pages/CoursePage'
import ResultsPage from '../pages/ResultsPage'
import EventsPage from '../pages/EventsPage'
import ServicesPage from '../pages/ServicesPage'


const AdminRoutes = () => {

    return (
        <>
            <Routes>
                <Route path='/' element={<AdminLayout />} >

                    <Route path='/' element={<ApplyPage />} />
                    <Route path='courses' element={<CoursePage />} />
                    <Route path='results' element={<ResultsPage />} />
                    <Route path='events' element={<EventsPage />} />
                    <Route path='services' element={<ServicesPage />} />

                </Route>
            </Routes>

        </>
    )
}

export default AdminRoutes