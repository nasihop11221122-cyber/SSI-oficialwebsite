// src/admin/AdminLayout.jsx
//
// Root layout for all /admin/* routes.
// Renders: sidebar (left) + <Outlet /> (right scrollable area).
//
// Router setup in App.jsx:
//   <Route path="/admin" element={<AdminLayout />}>
//     <Route index element={<Navigate to="/admin/applies" replace />} />
//     <Route path="applies"     element={<AppliesAdmin />}     />
//     <Route path="courses"     element={<CoursesAdmin />}     />
//     <Route path="projects"    element={<ProjectsAdmin />}    />
//     <Route path="services"    element={<ServicesAdmin />}    />
//     <Route path="certificate" element={<CertificateAdmin />} />
//     <Route path="events"      element={<EventsAdmin />}      />
//   </Route>

// import { Outlet } from "react-router-dom";
// import AdminSidebar from '../AdminSidebar.jsx'

// const AdminLayout2 = () => (
//   <div className="flex h-screen overflow-hidden bg-bg-dark">

//     {/* Fixed sidebar */}
//     <AdminSidebar />

//     {/* Scrollable main content */}
//     <main className="flex-1 overflow-y-auto">
//       <Outlet />
//     </main>

//   </div>
// );

// export default AdminLayout2;