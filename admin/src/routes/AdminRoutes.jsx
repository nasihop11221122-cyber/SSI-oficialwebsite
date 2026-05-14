import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import AdminLayout from '../components/layout/AdminLayout.jsx'
// import AdminLayout2 from '../components/layout/AdminLayout2.jsx'



// importing pages
import ApplyPage from '../pages/ApplyPage'
// import CoursePage from '../pages/CoursePage'
import ResultsPage from '../pages/ResultsPage'
import EventsPage from '../pages/EventsPage'
import ServicesPage from '../pages/ServicesPage'
import CertificatePage from '../pages/CertificatePage'
// import ProjectCreate from '../pages/ProjectCreate.jsx'
import Projects from '../pages/Projects.jsx'
import CoursesPage from '../pages/Courses.page.jsx'
// import CourseCreate from '../pages/CourseCreate.jsx'
import ProjectModel from '../pages/ProjectModel.jsx'
import CourseForm from '../pages/CourseForm.jsx'



//importing pages 2
// import AppliesAdmin from '../pages/AppliesAdmin'
// import CoursesAdmin from '../pages/CoursesAdmin'
// import ResultsAdmin from '../pages/ResultsAdmin'
// import EventsAdmin from '../pages/EventsAdmin'
// import ServicesAdmin from '../pages/ServicesAdmin'
// import ProjectsAdmin from '../pages/ProjectsAdmin'
// import CertificateAdmin from '../pages/CertificateAdmin'

const AdminRoutes = () => {

    return (
        <>
            <Routes>
                {/* <Route path='/' element={<AdminLayout />} > */}

                <Route path='/' element={<ApplyPage />} />
                {/* <Route path='courses' element={<CoursePage />} /> */}
                <Route path='results' element={<ResultsPage />} />
                <Route path='events' element={<EventsPage />} />
                <Route path='services' element={<ServicesPage />} />
                <Route path='certificates' element={<CertificatePage />} />


                <Route path='/projectCrud/:id' element={<ProjectModel />} />
                <Route path='/projects' element={<Projects />} />
                <Route path='/courses' element={<CoursesPage />} />
                <Route path='/courseForm/:id' element={<CourseForm />} />


                {/* </Route> */}
            </Routes>


            {/* <Routes>
                <Route path="/admin" element={<AdminLayout2 />}>
                    <Route index element={<Navigate to="/admin/applies" replace />} />
                    <Route path="applies" element={<AppliesAdmin />} />
                    <Route path="courses" element={<CoursesAdmin />} />
                    <Route path="projects" element={<ProjectsAdmin />} />
                    <Route path="services" element={<ServicesAdmin />} />
                    <Route path="certificate" element={<CertificateAdmin />} />
                    <Route path="events" element={<EventsAdmin />} />
                </Route>
            </Routes> */}

        </>
    )
}

export default AdminRoutes