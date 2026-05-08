import React, { useEffect } from 'react'
import {
  Search, Star, Clock, BookOpen, Users, Edit, Trash2, PlayCircle
} from 'lucide-react';
import { useState } from 'react'
import { Button } from '../components/common/Button'
import { CourseForm } from '../components/forms/CourseForm'
import Modal from '../components/common/Modal'
import api from '../services/api'
import toast from 'react-hot-toast'
import SkeletonModal from '../components/common/SkeletonModal';


const CoursePage = () => {
  const [openModal, setOpenModal] = useState(false)
  const [fetchCourses, setFetchCourses] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState("create")
  const [selectedCourse, setSelectedCourse] = useState(null);


  // for main btn logic
  const handleCreate = () => {
    setMode("create")
    setSelectedCourse(null)
    setOpenModal(true)
  }


  const handleEdit = async (course) => {
    setMode('edit')
    setSelectedCourse(course);
    console.log(course, 'selected course for edit');
    setOpenModal(true)
  }


  const handleDelete = async (id) => {
    try {
      const resp = await api.delete(`/api/courses/${id}`);
      toast.success(resp.data.msg)
      fetchCourseData();
    }
    catch (error) {
      toast.error(error.message)
    }
  }


  const fetchCourseData = async () => {
    try {
      setIsLoading(true);

      const response = await api.get('/api/courses');

      await new Promise(resolve => setTimeout(resolve, 1200));
      setFetchCourses(response.data.AllCourses);
      toast.success(response.data.msg);
      setIsLoading(false)
    }
    catch (error) {
      toast.error(error.message);
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchCourseData();
  }, []);

  if (isLoading) {
    return (
      <SkeletonModal
        gridCols="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        count={8} />
    );
  }


  return (
    <>
      <section className='w-full h-auto p-4 sm:p-6'>
        <div className='max-w-3xl p-6'>
          <h1 className='text-3xl font-bold mb-4'>Course Management</h1>

          <Button onClick={handleCreate}
            child="Create Course" />
        </div>

        <main>
          {/* Course list and management UI goes here */}
          {/* Search Bar */}
          <div className="w-full md:w-96 relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-cyan-600 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {/* Subtle background glow effect on focus */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-2xl blur opacity-0 group-focus-within:opacity-20 transition duration-500 -z-10"></div>
          </div>

          {/* Courses Grid */}
          {fetchCourses?.length === 0 ? (
            <div className="text-center py-20 bg-cyan-50/50 rounded-3xl border border-dashed border-cyan-200">
              <Search className="mx-auto h-12 w-12 text-cyan-300 mb-4" />
              <h3 className="text-lg font-medium text-cyan-900">No courses found</h3>
              <p className="mt-1 text-cyan-600/70">Try adjusting your search terms or filters.</p>
            </div>
          ) : (
            <div className="w-full h-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8 my-4">
              {fetchCourses?.map((course) => (
                <div
                  key={course._id}
                  className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-cyan-100 shadow-sm hover:shadow-xl hover:shadow-cyan-900/10 hover:-translate-y-1.5 transition-all duration-400 ease-out"
                >
                  {/* Card Image / Thumbnail Area */}
                  <div className="relative h-48 w-full overflow-hidden bg-cyan-50">
                    <img
                      src={course.thumbnail?.url}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-cyan-900/10 group-hover:bg-transparent transition-colors duration-300" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-cyan-700 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                        {course.category}
                      </span>
                    </div>

                    {/* Featured Badge */}
                    {course.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1.5 bg-cyan-600/90 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Content Area */}
                  <div className="p-5 flex-1 flex flex-col">

                    {/* Level & Students */}
                    <div className="flex items-center justify-between mb-3 text-sm">
                      <div className="flex items-center gap-1.5 text-cyan-600 font-medium">
                        <span className="px-2 py-0.5 bg-cyan-50 text-cyan-700 text-xs font-semibold rounded-full border border-cyan-100">
                          {course.level}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-cyan-600/70">
                        <Users size={16} />
                        <span>{course.students ?? 0}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1 group-hover:text-cyan-700 transition-colors line-clamp-2">
                      {course.title}
                    </h3>

                    {/* Subtitle */}
                    <p className="text-sm text-gray-500 mb-2 line-clamp-1">
                      {course.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-gray-600">
                      {course.description?.length > 100
                        ? course.description.substring(0, 100) + '...'
                        : course.description}
                    </p>

                    {/* Spacer */}
                    <div className="flex-1" />

                    {/* Course Metadata */}
                    <div className="flex items-center gap-4 py-4 border-t border-cyan-50 text-sm text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <Clock size={16} className="text-cyan-600" />
                        <span>{course.duration}</span>
                      </div>
                    </div>

                    {/* Footer: Actions */}
                    <div className="flex items-center justify-end gap-2 pt-2">
                      <Button
                        className="p-2.5 rounded-md bg-cyan-50 hover:bg-cyan-600 text-gray-400 hover:text-white transition-all duration-300 shadow-sm hover:shadow-cyan-600/30"
                        title="Edit Course"
                        icon={Edit}
                        onClick={() => handleEdit(course)}
                      />
                      <Button
                        onClick={() => handleDelete(course._id)}
                        className="p-1.5 text-gray-400 hover:text-white hover:bg-red-500 rounded-md transition-all"
                        title="Delete Course"
                        icon={Trash2}
                      />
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
          title={mode === 'create' ? 'Create Course' : 'Edit Course'}>

          <CourseForm
            mode={mode}
            initialData={selectedCourse}
            closeModal={() => setOpenModal(false)}
            refreshCourses={fetchCourseData} />

        </Modal>
      </section>
    </>
  )
}

export default CoursePage