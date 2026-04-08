// import React from 'react'
// import { BsArrowUpRight } from "react-icons/bs";
// import "../../App.css"

// const About = () => {
//   return (
//     <div className='bg-[#F8F8FA] h-screen w-full'>

//       <div className="h-1/4 w-full flex">

//         <div className="h-full w-1/4 flex ">

//           <button className=' flex items-center px-5 py-1 gap-2 group overflow-hidden'>
//             <span className='rounded-full bg-black text-white h-7 w-7 flex items-center justify-center relative overflow-hidden'>
//               <BsArrowUpRight className='absolute transition-all duration-500 ease group-hover:translate-x-5 group-hover:-translate-y-5 group-hover:opacity-0' />
//               <BsArrowUpRight className='absolute translate-y-4 -translate-x-4 opacity-0 transition-all duration-500 ease group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100' />
//             </span>

//             <span className='text-black font-medium flex flex-col relative overflow-hidden h-6 justify-center'>

//               <h1 className='transition-all duration-500 ease group-hover:-translate-y-8'>
//                 About us
//               </h1>

//               <h1 className='absolute translate-y-8 transition-all duration-500 ease group-hover:translate-y-0'>
//                 About us
//               </h1>
//             </span>
//           </button>

//         </div>

//         <div className="h-full w-3/4 bg-gray-500">

//           <h1>
//             Results for every project,
//             <br />
//             with a focus on design and functionality
//             with a focus on design and functionality
//           </h1>

//         </div>

//       </div>

//       <div className="h-3/4 w-full bg-green-500">
//         <div className=""></div>
//         <div className=""></div>
//       </div>

//     </div>
//   )
// }

// export default About


import React, { useEffect, useRef } from 'react';
import { BsArrowUpRight } from "react-icons/bs";
import "../../App.css"
// GSAP import karein
import gsap from 'gsap';

const About = () => {
  // Text ke liye reference create karein
  const textRef = useRef(null);

  useEffect(() => {
    // Text ko letters mein split karne ka function
    const splitTextToSpans = (element) => {
      const text = element.innerText;
      element.innerHTML = '';

      // Har letter ko ek span mein daal rahe hain
      text.split('').forEach((char) => {
        const span = document.createElement('span');
        span.innerText = char;
        // Spaces ki wajah se layout na toote, isliye span styling
        if (char === ' ') {
          span.style.width = '0.25em'; // Space ka width
          span.style.display = 'inline-block';
        }
        // Initial color set karein (Grey)
        span.style.color = '#6D6D6D';
        element.appendChild(span);
      });
    };

    if (textRef.current) {
      splitTextToSpans(textRef.current);

      const letters = textRef.current.querySelectorAll('span');

      // GSAP Timeline banayein
      const tl = gsap.timeline();

      // Animation: Har letter par loop chalayenge
      letters.forEach((letter) => {
        tl.to(letter, {
          color: 'black',         // Grey se Black
          duration: 0.2,          // Har letter change hone mein time
          ease: "power2.out"      // Smooth movement
        }, "-=0.08"); // "-=0.08" ka matlab hai ki agla letter thoda pehle start ho jaye (overlap)
        // Isse animation "flow" jaisi lagti hai, bilkul na ke ruki hui.
      });
    }

  }, []); // Sirf page load pe chalega

  return (
    <div className='bg-[#F8F8FA] h-screen w-full'>

      <div className="h-1/4 w-full flex">

        <div className="h-full w-1/4 flex pb-10">

          <button className='flex items-center px-5 py-1 gap-2 group overflow-hidden border border-transparent transition-colors duration-300'>
            <span className='rounded-full bg-black text-white h-7 w-7 flex items-center justify-center relative overflow-hidden'>
              <BsArrowUpRight className='absolute transition-all duration-500 ease group-hover:translate-x-5 group-hover:-translate-y-5 group-hover:opacity-0' />
              <BsArrowUpRight className='absolute translate-y-4 -translate-x-4 opacity-0 transition-all duration-500 ease group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100' />
            </span>

            <span className='text-black font-medium flex flex-col relative overflow-hidden h-6 justify-center'>
              <h1 className='transition-all duration-500 ease group-hover:-translate-y-8'>
                About us
              </h1>
              <h1 className='absolute translate-y-8 transition-all duration-500 ease group-hover:translate-y-0'>
                About us
              </h1>
            </span>
          </button>

        </div>

        <div className="h-full w-3/4 bg-gray-500 flex items-center justify-center flex-col">

          <h1 ref={textRef} className="font-sans text-5xl font-medium ">
            Results for every project,
            <br />
            with a focus on 
          </h1>

          <h1 className="font-sans text-5xl font-medium">
           design and functionality
          </h1>

        </div>

      </div>

      <div className="h-3/4 w-full bg-green-500">
        <div className=""></div>
        <div className=""></div>
      </div>

    </div>
  )
}

export default About;