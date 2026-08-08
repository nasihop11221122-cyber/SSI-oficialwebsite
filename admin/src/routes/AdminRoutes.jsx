import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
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
import AuthPage from '../pages/Auth system/AuthPage.jsx'
import AdminLayout from '../components/layout/AdminLayout.jsx'
import ProtectedRoutes from './ProtectedRoutes.jsx'
import PublicRoutes from './PublicRoutes.jsx'
import Addmember from '../pages/Addmember.jsx'
import { MemberForm } from '../components/forms/MemberForm.jsx'
import Roadmap from '../pages/Roadmap.jsx'
import RoleRMPcreate from '../pages/RoleRMPcreate.jsx'
import Rodmapupdateform from '../pages/Rodmapupdateform.jsx'
import AddRBRM from '../pages/AddRBRM.jsx'



const AdminRoutes = () => {

    return (
        <>
            <Routes>

                <Route element={<ProtectedRoutes />}>
                    <Route path='/' element={<AdminLayout />} >
                        <Route path='/' element={<ApplyPage />} />
                        {/* <Route path='courses' element={<CoursePage />} /> */}
                        <Route path='results' element={<ResultsPage />} />
                        <Route path="/events" element={<EventsPage />} />
                        <Route path='services' element={<ServicesPage />} />
                        <Route path='certificates' element={<CertificatePage />} />

                        <Route path='/projectCrud/:id' element={<ProjectModel />} />
                        <Route path='/projects' element={<Projects />} />
                        <Route path='/courses' element={<CoursesPage />} />
                        <Route path='/courseForm/:id' element={<CourseForm />} />
                        <Route path="addmember" element={<Addmember />} />
                        <Route path="memberform" element={<MemberForm />} />
                        <Route path='/roadmaps' element={<Roadmap/>}/>
                        <Route path="Admin/addRBRM" element={<RoleRMPcreate />} />
                        <Route path="/updatedroadmap/:id" element={<Rodmapupdateform />} />
                         
                        
                        
                    </Route>

                </Route>


                {/* Public routes... */}
                <Route element={<PublicRoutes />}>
                    <Route path='/auth' element={<AuthPage />} />
                </Route>
            </Routes>


        </>
    )
}

export default AdminRoutes




// const AdminRoutes = () => {
//     return (
//         <Routes>

//             {/* ── Protected: auth check FIRST, then layout ── */}
//             <Route element={<ProtectedRoutes />}>
//                 <Route element={<AdminLayout />}>
//                     <Route path='/'                  element={<ApplyPage />} />
//                     <Route path='results'            element={<ResultsPage />} />
//                     <Route path='events'             element={<EventsPage />} />
//                     <Route path='services'           element={<ServicesPage />} />
//                     <Route path='certificates'       element={<CertificatePage />} />
//                     <Route path='/projects'          element={<Projects />} />
//                     <Route path='/projectCrud/:id'   element={<ProjectModel />} />
//                     <Route path='/courses'           element={<CoursesPage />} />
//                     <Route path='/courseForm/:id'    element={<CourseForm />} />
//                 </Route>
//             </Route>

//             {/* ── Public: no layout, no sidebar ── */}
//             <Route element={<PublicRoutes />}>
//                 <Route path='/auth' element={<AuthPage />} />
//             </Route>

//         </Routes>
//     )
// }