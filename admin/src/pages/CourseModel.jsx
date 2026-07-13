// import { X, Edit3, Star, Users, Clock, BookOpen, CheckCircle, List } from "lucide-react";

// const CourseModal = ({ course, onClose, onEdit }) => {
//   if (!course) return null;

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto"
//       style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
//       onClick={onClose}
//     >
//       <div
//         className="w-full max-w-2xl my-8 bg-white rounded-2xl overflow-hidden border border-gray-200"
//         onClick={e => e.stopPropagation()}
//       >
//         {/* Thumbnail Banner */}
//         {course.thumbnail?.url ? (
//           <div className="w-full h-max overflow-hidden bg-gray-100 relative">
//             <img src={course.thumbnail.url} alt={course.title} className="w-full h-full object-cover" />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
//             {course.featured && (
//               <span className="absolute top-4 left-4 flex items-center gap-1 text-[11px] font-medium text-white bg-black/50 px-2.5 py-1 rounded-full">
//                 <Star size={10} /> Featured
//               </span>
//             )}
//           </div>
//         ) : (
//           <div className="w-full h-32 bg-gray-100 flex items-center justify-center">
//             <BookOpen size={32} className="text-gray-300" />
//           </div>
//         )}

//         {/* Header */}
//         <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-gray-100">
//           <div className="min-w-0">
//             <p className="text-[10px] text-gray-400 tracking-widest uppercase mb-1">{course.category || "Uncategorized"}</p>
//             <h2 className="text-lg font-medium text-gray-900 m-0 leading-snug">{course.title}</h2>
//             {course.subtitle && <p className="text-sm text-gray-500 mt-1 m-0">{course.subtitle}</p>}
//           </div>
//           <button
//             onClick={onClose}
//             className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors flex-shrink-0 mt-0.5"
//           >
//             <X size={16} />
//           </button>
//         </div>

//         {/* Meta Pills */}
//         <div className="flex flex-wrap gap-2 px-6 py-4 border-b border-gray-100">
//           {course.level && (
//             <span className="text-xs text-gray-600 bg-gray-100 rounded-full px-3 py-1">{course.level}</span>
//           )}
//           {course.duration && (
//             <span className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 rounded-full px-3 py-1">
//               <Clock size={10} /> {course.duration}
//             </span>
//           )}
//           {course.students !== undefined && (
//             <span className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 rounded-full px-3 py-1">
//               <Users size={10} /> {course.students} students
//             </span>
//           )}
//           <span className="text-xs text-gray-400 bg-gray-50 border border-gray-200 rounded-full px-3 py-1 font-mono">
//             {course.slug}
//           </span>
//         </div>

//         {/* Scrollable Body */}
//         <div className="px-6 py-5 space-y-6 max-h-[50vh] overflow-y-auto">

//           {/* Description */}
//           {course.description && (
//             <div>
//               <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-2">Description</p>
//               <p className="text-sm text-gray-600 leading-relaxed m-0">{course.description}</p>
//             </div>
//           )}

//           {/* About */}
//           {course.about && (
//             <div>
//               <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-2">About</p>
//               <p className="text-sm text-gray-600 leading-relaxed m-0">{course.about}</p>
//             </div>
//           )}

//           {/* Why Enroll */}
//           {course.whyEnroll && (
//             <div>
//               <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-2">Why Enroll</p>
//               <p className="text-sm text-gray-600 leading-relaxed m-0">{course.whyEnroll}</p>
//             </div>
//           )}

//           {/* What You Learn */}
//           {course.whatYouLearn?.length > 0 && (
//             <div>
//               <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-3">What You'll Learn</p>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                 {course.whatYouLearn.map((item, i) => (
//                   <div key={i} className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-lg border border-gray-100">
//                     <CheckCircle size={13} className="text-gray-400 mt-0.5 flex-shrink-0" />
//                     <div className="min-w-0">
//                       <p className="text-xs font-medium text-gray-700 m-0">{item.title}</p>
//                       {item.caption && <p className="text-[11px] text-gray-400 m-0 mt-0.5">{item.caption}</p>}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Curriculum */}
//           {course.curriculum?.length > 0 && (
//             <div>
//               <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-3">Curriculum</p>
//               <div className="space-y-2">
//                 {course.curriculum.map((section, i) => (
//                   <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
//                     <span className="text-[10px] font-medium text-gray-400 mt-0.5 flex-shrink-0 w-5 text-right">{i + 1}.</span>
//                     <div className="min-w-0">
//                       <p className="text-xs font-medium text-gray-700 m-0">{section.title}</p>
//                       {section.tags?.length > 0 && (
//                         <div className="flex flex-wrap gap-1 mt-1.5">
//                           {section.tags.map((tag, j) => (
//                             <span key={j} className="text-[10px] text-gray-500 bg-white border border-gray-200 rounded px-1.5 py-0.5">{tag}</span>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 text-sm text-gray-500 hover:text-gray-800 transition-colors"
//           >
//             Close
//           </button>
//           <button
//             onClick={onEdit}
//             className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors"
//           >
//             <Edit3 size={13} /> Edit Course
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CourseModal;




































import React, { useState } from "react";
import {
  X,
  Edit3,
  Star,
  Users,
  Clock,
  BookOpen,
  Trash2,
  Image as ImageIcon,
  List,
  CheckCircle,
  Info,
  Calendar
} from "lucide-react";
import CourseClassesManager from "../components/parts/courses/CourseClassesManager";
import CourseImageManager from "../components/parts/courses/CoursesImageManager";
import CourseCurriculumManager from "../components/parts/courses/CourseCurriculumManager";
import CourseWhatYouLearnManager from "../components/parts/courses/CourseWhatYouLearnManager";

const CourseModal = ({ course, onClose, onEdit, onDelete }) => {
  // Tab state track karne ke liye
  const [activeTab, setActiveTab] = useState("overview");

  if (!course) return null;

  // Tabs ki list
  const tabs = [
    { id: "overview", label: "Overview", icon: <Info size={16} /> },
    { id: "slide_images", label: "Slide Images", icon: <ImageIcon size={16} /> },
    { id: "curriculum", label: "Curriculum", icon: <List size={16} /> },
    { id: "what_you_learn", label: "What You Learn", icon: <CheckCircle size={16} /> },
    { id: "classes", label: "Classes", icon: <Calendar size={16} /> },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden"
      style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[85vh] bg-white rounded-2xl overflow-hidden border border-gray-200 flex shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ================= LEFT SIDEBAR ================= */}
        <div className="w-72 bg-gray-50 flex flex-col border-r border-gray-200 flex-shrink-0">

          {/* Sidebar Thumbnail */}
          {course.thumbnail?.url ? (
            <div className="w-full h-40 overflow-hidden bg-gray-100 relative flex-shrink-0">
              <img src={course.thumbnail.url} alt={course.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              {course.featured && (
                <span className="absolute top-3 left-3 flex items-center gap-1 text-[10px] font-medium text-white bg-black/50 px-2 py-1 rounded-full">
                  <Star size={10} /> Featured
                </span>
              )}
            </div>
          ) : (
            <div className="w-full h-40 bg-gray-200 flex items-center justify-center flex-shrink-0">
              <BookOpen size={32} className="text-gray-400" />
            </div>
          )}

          {/* Sidebar Tabs */}
          <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
            <p className="px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Menu
            </p>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${activeTab === tab.id
                  ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                  : "text-gray-500 hover:bg-gray-200 hover:text-gray-900"
                  }`}
              >
                <span className={activeTab === tab.id ? "text-blue-600" : "text-gray-400"}>
                  {tab.icon}
                </span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sidebar Actions (Edit & Delete) */}
          <div className="p-4 border-t border-gray-200 space-y-2 bg-gray-50 flex-shrink-0">
            <button
              onClick={onEdit}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Edit3 size={14} /> Edit Course
            </button>
            <button
              onClick={onDelete}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors border border-red-100"
            >
              <Trash2 size={14} /> Delete Course
            </button>
          </div>
        </div>

        {/* ================= RIGHT MAIN CONTENT ================= */}
        <div className="flex-1 flex flex-col bg-white overflow-hidden">

          {/* Main Header */}
          <div className="flex items-start justify-end gap-4 px-8 py-6 border-b border-gray-100 flex-shrink-0">

            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-colors flex-shrink-0"
            >
              <X size={18} />
            </button>
          </div>

          {/* Dynamic Content Area */}
          <div className="flex-1 overflow-y-auto px-8 py-6">

            {/* --- OVERVIEW TAB CONTENT --- */}
            {activeTab === "overview" && (
              <div className="space-y-8 animate-in fade-in duration-300">


                <div className="min-w-0">
                  <p className="text-[11px] text-gray-400 tracking-widest uppercase mb-1 font-semibold">
                    {course.category || "Uncategorized"}
                  </p>
                  <h2 className="text-2xl font-bold text-gray-900 m-0 leading-snug">{course.title}</h2>
                  {course.subtitle && <p className="text-sm text-gray-500 mt-2 m-0">{course.subtitle}</p>}
                </div>


                {/* Meta Pills */}
                <div className="flex flex-wrap gap-2">
                  {course.level && (
                    <span className="text-xs font-medium text-gray-700 bg-gray-100 rounded-full px-3 py-1.5">{course.level}</span>
                  )}
                  {course.duration && (
                    <span className="flex items-center gap-1.5 text-xs font-medium text-gray-700 bg-gray-100 rounded-full px-3 py-1.5">
                      <Clock size={12} /> {course.duration}
                    </span>
                  )}
                  {course.students !== undefined && (
                    <span className="flex items-center gap-1.5 text-xs font-medium text-gray-700 bg-gray-100 rounded-full px-3 py-1.5">
                      <Users size={12} /> {course.students} students
                    </span>
                  )}
                  <span className="text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 font-mono">
                    {course.slug}
                  </span>
                </div>

                {/* Description */}
                {course.description && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-sm text-gray-600 leading-relaxed m-0">{course.description}</p>
                  </div>
                )}

                {/* About */}
                {course.about && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">About This Course</h3>
                    <p className="text-sm text-gray-600 leading-relaxed m-0">{course.about}</p>
                  </div>
                )}

                {/* Why Enroll */}
                {course.whyEnroll && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Why Enroll?</h3>
                    <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100">
                      <p className="text-sm text-gray-700 leading-relaxed m-0">{course.whyEnroll}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* --- SLIDE IMAGES TAB CONTENT --- */}
            {activeTab === "slide_images" && (
              <div className="animate-in fade-in duration-300">
                {/* <h3 className="text-lg font-semibold text-gray-900 mb-4">Slide Images</h3> */}
                {/* Empty Container for Slide Images */}
                {/* <div className="w-full h-64 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center bg-gray-50">
                  <p className="text-gray-400 text-sm">Slide images content will appear here.</p>
                </div> */}
                <CourseImageManager courseId={course._id} apiBaseUrl="http://localhost:5001/api" />
              </div>
            )}

            {/* --- CURRICULUM TAB CONTENT --- */}
            {activeTab === "curriculum" && (
              <div className="animate-in fade-in duration-300">
                {/* <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Curriculum</h3>
                <div className="w-full h-64 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center bg-gray-50">
                  <p className="text-gray-400 text-sm">Curriculum structure will appear here.</p>
                </div> */}
                <CourseCurriculumManager courseId={course._id} />
              </div>
            )}

            {/* --- WHAT YOU LEARN TAB CONTENT --- */}
            {activeTab === "what_you_learn" && (
              <div className="animate-in fade-in duration-300">
                {/* <h3 className="text-lg font-semibold text-gray-900 mb-4">What You Will Learn</h3>
                <div className="w-full h-64 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center bg-gray-50">
                  <p className="text-gray-400 text-sm">Learning outcomes will appear here.</p>
                </div> */}
                <CourseWhatYouLearnManager courseId={course._id} />
              </div>
            )}
            {activeTab === "classes" && (
              <div className="animate-in fade-in duration-300">
                <CourseClassesManager
                  courseId={course._id}
                  apiBaseUrl="http://localhost:5000/api"
                />
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default CourseModal;