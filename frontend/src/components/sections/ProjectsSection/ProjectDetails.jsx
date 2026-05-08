import React, { useEffect, useState } from 'react'
import { projects, ProjectsFullData } from "../../../constants/Projectsdata.js"
import ScrollReveal from '../../../hooks/ScrollReveal.jsx';
import { Link } from 'react-router-dom';
import { ArrowBtn } from '../../UI/ArrowBtn.jsx';
import api from '../../../services/api.js';

const ProjectDetails = () => {

  let [projects, setProjects] = useState([])

  useEffect(() => {
    async function getProjects() {
      const { data } = await api.get('/api/projects');
      setProjects(data.data);
    }
    getProjects()
  }, [])


  return (
    <div className="relative z-10 -mt-20 pt-10 pb-20 backdrop-blur-xs bg-white/90 rounded-t-3xl">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {projects.map((item, index) => (
          <Link
            key={index}
            to={`/projectDetails/${item._id}`}
            className="w-full"
          >

            {/* Image */}
            <ScrollReveal className="rounded-3xl overflow-hidden bg-gray-100">
              <img
                src={item?.thumbnail?.url}
                alt={item?.name}
                className="w-full h-auto object-cover transition duration-500 hover:scale-105"
              />
            </ScrollReveal>

            {/* Text */}
            <div className="mt-4">
              <h2 className="text-xl font-semibold text-black">
                {item?.name}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {item?.description}
              </p>
            </div>

          </Link >
        ))}

      </div>

      <div className="w-full flex items-center justify-center pb-4 md:pb-5 mt-20  ">
        <ArrowBtn
          label="CONTACT US"
          iconBg="bg-white"
          iconColor="text-black"
          textColor="text-white"
          padding="px-4 py-4"
          hoverIconBg="group-hover:bg-white"
          hoverTextColor="group-hover:text-white"
          hoverBtnBg="hover:bg-black"
          hoverIconColor="group-hover:text-black"
          btnBg='bg-black'
        />
      </div>

    </div>
  )
}

export default ProjectDetails;