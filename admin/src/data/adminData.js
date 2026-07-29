// src/admin/data/adminData.js
//
// All admin panel static data.
// Replace with API calls when backend is ready.
// Each section has: data array + stats config + table columns config.

// ─────────────────────────────────────────────────────────────────────────────
// NAV ITEMS
// Used by AdminSidebar to render navigation links.
// ─────────────────────────────────────────────────────────────────────────────
export const NAV_ITEMS = [
    { key: "applies", label: "Applies", path: "/admin/applies" },
    { key: "courses", label: "Courses", path: "/admin/courses" },
    { key: "projects", label: "Projects", path: "/admin/projects" },
    { key: "services", label: "Services", path: "/admin/services" },
    { key: "certificate", label: "Certificate", path: "/admin/certificate" },
    { key: "events", label: "Events", path: "/admin/events" },
];

// ─────────────────────────────────────────────────────────────────────────────
// APPLIES
// ─────────────────────────────────────────────────────────────────────────────
export const APPLIES_DATA = [
    { id: 1, name: "Ahmad Khan", email: "ahmad@gmail.com", course: "Graphic Designing", phone: "0301-1234567", date: "2025-05-01", status: "Pending" },
    { id: 2, name: "Sara Bibi", email: "sara@gmail.com", course: "Web Development", phone: "0302-7654321", date: "2025-05-02", status: "Approved" },
    { id: 3, name: "Usman Ali", email: "usman@gmail.com", course: "UI/UX Design", phone: "0303-1122334", date: "2025-05-03", status: "Pending" },
    { id: 4, name: "Fatima Noor", email: "fatima@gmail.com", course: "Video Editing", phone: "0304-5566778", date: "2025-05-04", status: "Rejected" },
    { id: 5, name: "Bilal Zafar", email: "bilal@gmail.com", course: "3D Modeling", phone: "0305-9988776", date: "2025-05-05", status: "Approved" },
    { id: 6, name: "Ayesha Malik", email: "ayesha@gmail.com", course: "Cybersecurity", phone: "0306-4433221", date: "2025-05-06", status: "Pending" },
    { id: 7, name: "Hamza Shah", email: "hamza@gmail.com", course: "C++ Programming", phone: "0307-6677889", date: "2025-05-07", status: "Approved" },
    { id: 8, name: "Zainab Iqbal", email: "zainab@gmail.com", course: "Digital Marketing", phone: "0308-2233445", date: "2025-05-08", status: "Pending" },
    { id: 9, name: "Tariq Mehmood", email: "tariq@gmail.com", course: "Computer IT", phone: "0309-8877665", date: "2025-05-09", status: "Approved" },
    { id: 10, name: "Hina Raza", email: "hina@gmail.com", course: "Web Development", phone: "0310-1231231", date: "2025-05-10", status: "Pending" },
    { id: 11, name: "Danish Siddiqui", email: "danish@gmail.com", course: "Graphic Designing", phone: "0311-3214321", date: "2025-05-11", status: "Approved" },
    { id: 12, name: "Mariam Yousaf", email: "mariam@gmail.com", course: "UI/UX Design", phone: "0312-9876543", date: "2025-05-12", status: "Pending" },
];

export const APPLIES_STATS = (data) => [
    { label: "Total Applies", value: data.length, change: "+3 this week", trend: "up" },
    { label: "Approved", value: data.filter(r => r.status === "Approved").length, change: "41% rate", trend: "up" },
    { label: "Pending", value: data.filter(r => r.status === "Pending").length, change: "Review needed", trend: "neutral" },
    { label: "Rejected", value: data.filter(r => r.status === "Rejected").length, change: "8% rate", trend: "down" },
];

export const APPLIES_COLS = ["#", "Name", "Email", "Course", "Phone", "Date", "Status", "Actions"];

// ─────────────────────────────────────────────────────────────────────────────
// COURSES
// ─────────────────────────────────────────────────────────────────────────────
export const COURSES_ADMIN_DATA = [
    { id: 1, title: "Graphic Designing", category: "Design", level: "Beginner", duration: "3 Months", students: 2400, status: "Active" },
    { id: 2, title: "Web Development", category: "Development", level: "Intermediate", duration: "6 Months", students: 3100, status: "Active" },
    { id: 3, title: "3D Modeling & Animation", category: "3D Modeling", level: "Intermediate", duration: "4 Months", students: 980, status: "Active" },
    { id: 4, title: "UI/UX Design", category: "Design", level: "Beginner", duration: "3 Months", students: 1800, status: "Active" },
    { id: 5, title: "Digital Marketing", category: "Marketing", level: "Beginner", duration: "2 Months", students: 1400, status: "Active" },
    { id: 6, title: "Video Editing", category: "Video Editing", level: "Beginner", duration: "2 Months", students: 1100, status: "Active" },
    { id: 7, title: "Computer IT Fundamentals", category: "CIT", level: "Beginner", duration: "2 Months", students: 2000, status: "Active" },
    { id: 8, title: "C++ Programming", category: "Development", level: "Intermediate", duration: "3 Months", students: 860, status: "Draft" },
    { id: 9, title: "Cybersecurity Basics", category: "CIT", level: "Advanced", duration: "4 Months", students: 720, status: "Active" },
];

export const COURSES_STATS = (data) => [
    { label: "Total Courses", value: data.length, change: "All courses", trend: "neutral" },
    { label: "Total Students", value: data.reduce((a, c) => a + c.students, 0).toLocaleString(), change: "+240 this month", trend: "up" },
    { label: "Active", value: data.filter(r => r.status === "Active").length, change: "88% published", trend: "up" },
    { label: "Draft", value: data.filter(r => r.status === "Draft").length, change: "Pending publish", trend: "neutral" },
];

export const COURSES_COLS = ["#", "Title", "Category", "Level", "Duration", "Students", "Status", "Actions"];

// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS
// ─────────────────────────────────────────────────────────────────────────────
export const PROJECTS_ADMIN_DATA = [
    { id: 1, name: "Forma", client: "Forma Inc.", category: "Branding", date: "2025-01-15", status: "Completed" },
    { id: 2, name: "Oko", client: "Oko Studio", category: "Web Design", date: "2025-02-10", status: "Completed" },
    { id: 3, name: "Aren", client: "Aren Agency", category: "UI/UX", date: "2025-02-28", status: "In Progress" },
    { id: 4, name: "Lune", client: "Lune Labs", category: "Mobile App", date: "2025-03-12", status: "Completed" },
    { id: 5, name: "Arin", client: "Arin Co.", category: "Branding", date: "2025-03-25", status: "In Progress" },
    { id: 6, name: "Oura", client: "Oura Health", category: "Web Design", date: "2025-04-05", status: "Completed" },
    { id: 7, name: "Mosaicly", client: "Mosaicly Ltd", category: "UI/UX", date: "2025-04-18", status: "Draft" },
    { id: 8, name: "Neonpeak", client: "Neonpeak", category: "Branding", date: "2025-04-28", status: "In Progress" },
    { id: 9, name: "Aeronest", client: "Aeronest", category: "Mobile App", date: "2025-05-03", status: "Draft" },
];

export const PROJECTS_STATS = (data) => [
    { label: "Total Projects", value: data.length, change: "All time", trend: "neutral" },
    { label: "Completed", value: data.filter(r => r.status === "Completed").length, change: "55% done", trend: "up" },
    { label: "In Progress", value: data.filter(r => r.status === "In Progress").length, change: "Active now", trend: "neutral" },
    { label: "Draft", value: data.filter(r => r.status === "Draft").length, change: "Unpublished", trend: "neutral" },
];

export const PROJECTS_COLS = ["#", "Name", "Client", "Category", "Date", "Status", "Actions"];

// ─────────────────────────────────────────────────────────────────────────────
// SERVICES
// ─────────────────────────────────────────────────────────────────────────────
export const SERVICES_ADMIN_DATA = [
    { id: 1, number: "(01)", title: "Web Design & Development", subServices: 4, status: "Active" },
    { id: 2, number: "(02)", title: "UX Strategy & Research", subServices: 4, status: "Active" },
    { id: 3, number: "(03)", title: "Mobile App Design", subServices: 4, status: "Active" },
    { id: 4, number: "(04)", title: "Branding & Identity", subServices: 4, status: "Active" },
];

export const SERVICES_STATS = (data) => [
    { label: "Total Services", value: data.length, change: "All categories", trend: "neutral" },
    { label: "Sub-services", value: data.reduce((a, s) => a + s.subServices, 0), change: "4 per service", trend: "neutral" },
    { label: "Active", value: data.filter(r => r.status === "Active").length, change: "100% live", trend: "up" },
    { label: "Enquiries", value: 28, change: "+5 this week", trend: "up" },
];

export const SERVICES_COLS = ["#", "Number", "Title", "Sub-services", "Status", "Actions"];

// ─────────────────────────────────────────────────────────────────────────────
// CERTIFICATE
// ─────────────────────────────────────────────────────────────────────────────
export const CERTIFICATE_DATA = [
    { id: 1, name: "Ahmad Khan", course: "Graphic Designing", issued: "2025-04-10", grade: "A", status: "Issued" },
    { id: 2, name: "Sara Bibi", course: "Web Development", issued: "2025-04-15", grade: "B+", status: "Issued" },
    { id: 3, name: "Bilal Zafar", course: "3D Modeling", issued: "2025-04-20", grade: "A+", status: "Issued" },
    { id: 4, name: "Hamza Shah", course: "C++ Programming", issued: "2025-04-25", grade: "B", status: "Issued" },
    { id: 5, name: "Tariq Mehmood", course: "Computer IT", issued: "2025-05-01", grade: "A", status: "Issued" },
    { id: 6, name: "Danish Siddiqui", course: "Graphic Designing", issued: "2025-05-05", grade: "A+", status: "Issued" },
    { id: 7, name: "Usman Ali", course: "UI/UX Design", issued: "", grade: "-", status: "Pending" },
    { id: 8, name: "Ayesha Malik", course: "Cybersecurity", issued: "", grade: "-", status: "Pending" },
];

export const CERTIFICATE_STATS = (data) => [
    { label: "Total Issued", value: data.filter(r => r.status === "Issued").length, change: "All time", trend: "neutral" },
    { label: "This Month", value: data.filter(r => r.issued.startsWith("2025-05")).length, change: "May 2025", trend: "up" },
    { label: "A / A+ Grade", value: data.filter(r => r.grade === "A" || r.grade === "A+").length, change: "Top performers", trend: "up" },
    { label: "Pending", value: data.filter(r => r.status === "Pending").length, change: "Awaiting issue", trend: "neutral" },
];

export const CERTIFICATE_COLS = ["#", "Name", "Course", "Issued Date", "Grade", "Status", "Actions"];

// ─────────────────────────────────────────────────────────────────────────────
// EVENTS
// ─────────────────────────────────────────────────────────────────────────────
export const EVENTS_DATA = [
    { id: 1, title: "Web Dev Bootcamp", date: "2025-06-15", type: "Workshop", seats: 30, registered: 18, status: "Upcoming" },
    { id: 2, title: "Design Thinking Summit", date: "2025-06-22", type: "Seminar", seats: 50, registered: 42, status: "Upcoming" },
    { id: 3, title: "Freelancing Masterclass", date: "2025-07-05", type: "Masterclass", seats: 40, registered: 9, status: "Upcoming" },
];

export const EVENTS_STATS = (data) => [
    { label: "Total Events", value: data.length, change: "Upcoming", trend: "neutral" },
    { label: "Total Seats", value: data.reduce((a, e) => a + e.seats, 0), change: "Across all events", trend: "neutral" },
    { label: "Registered", value: data.reduce((a, e) => a + e.registered, 0), change: "57% filled", trend: "up" },
    { label: "Available", value: data.reduce((a, e) => a + (e.seats - e.registered), 0), change: "Open spots", trend: "neutral" },
];

export const EVENTS_COLS = ["#", "Title", "Date", "Type", "Seats", "Registered", "Status", "Actions"];