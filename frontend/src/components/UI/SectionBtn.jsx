import { useRef, useEffect } from "react";
import { BsArrowUpRight } from "react-icons/bs";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


export const SectionBtn = ({ label, onClick, title }) => {
  const btnRef = useRef(null);

  useEffect(() => {
    const el = btnRef.current;

    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
      }
    );
  }, [options]);

  return (
    <>

      <button useref={btnRef} className='flex items-center py-1 gap-2 group overflow-hidden transition-colors duration-300 font-normal'>
        <span className='rounded-full bg-black text-white h-6 w-6 flex items-center justify-center relative overflow-hidden'>
          <BsArrowUpRight className='absolute transition-all duration-500 ease group-hover:translate-x-5 group-hover:-translate-y-5 group-hover:opacity-0' />
          <BsArrowUpRight className='absolute translate-y-4 -translate-x-4 opacity-0 transition-all duration-500 ease group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100' />
        </span>

        <span className='text-muted font-medium flex flex-col relative overflow-hidden h-6 justify-center'>
          <p className='transition-all duration-500 ease group-hover:-translate-y-8 tracking-2 font-thin text-lg'>
            {label}
          </p>
          <p className='absolute translate-y-8 transition-all duration-500 ease group-hover:translate-y-0 tracking-2 font-thin text-lg'>
            {label}
          </p>
        </span>
      </button>
    </>
  );
};

