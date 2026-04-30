import { section } from 'framer-motion/client'
import React, { useEffect, useState } from 'react'
import noDataImg from "../../public/no-data-message.png";
import useReveal from '../hooks/useInView.js';
import NoDataModal from '../components/common/NoDataModal.jsx';
import api from '../services/api.js'



const Careers = () => {

  // animations ref:
  useReveal(".fade-up");
  useReveal(".slide-up", { y: 80, duration: 1 });
  useReveal(".slide-left", { x: -100, y: 0 });

  const [careers, setCareers] = useState([]);


  // const fetchCareers = async () => {
  //   const response = await api.get('/api/careers');
  //   setCareers(response.data.AllCareers)
  // }

  // useEffect(() => {
  //   fetchCareers();
  // }, [])


  return (
    <section className="relative min-h-screen py-24 bg-bg-section overflow-hidden">

      {careers ? (
        < NoDataModal
          src={noDataImg}
          alt='no-careers-image'
          msg='No Job Available Currently' />
      ) :
        (
          careers?.map((item) => (
            <div key={item.id} className="p-4 border-b">
              {item.name}
            </div>
          ))
        )}

    </section>
  )
}

export default Careers