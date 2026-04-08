import React, { useEffect, useRef, useState, useCallback } from 'react';
import { BsArrowUpRight } from 'react-icons/bs';
import profileImg from '../../../public/images/about.png';
// import LogoLoop from './LogoLoop';

const LINES = [
  'Results for every project,',
  'with a focus on design and functionality',
];

const About = () => {
  const sectionRef = useRef(null);
  const [letters, setLetters] = useState([]);
  const letterEls = useRef([]);

  useEffect(() => {
    const chars = [];
    LINES.forEach((line, li) => {
      if (li > 0) chars.push({ char: '\n' });
      for (const ch of line) chars.push({ char: ch });
    });
    setLetters(chars);
  }, []);

  const paintLetters = useCallback((count) => {
    letterEls.current.forEach((el, i) => {
      if (!el) return;
      el.style.color = i < count ? '#111111' : '#BBBBBB';
    });
  }, []);

  useEffect(() => {
    if (letters.length === 0) return;
    const textLetters = letters.filter(l => l.char !== '\n' && l.char !== ' ');
    const total = textLetters.length;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const winH = window.innerHeight;
      const progress = Math.max(0, Math.min(1,
        (winH - rect.top) / (sectionRef.current.offsetHeight + winH * 0.4)
      ));
      paintLetters(Math.floor(progress * total));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    setTimeout(() => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (rect && rect.top < window.innerHeight * 0.9) {
        let i = 0;
        const tick = () => {
          if (i <= total) { paintLetters(i); i += 3; setTimeout(tick, 20); }
        };
        tick();
      }
    }, 300);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [letters, paintLetters]);

  let letterIdx = 0;

  return (
    <div className='flex items-center justify-center'>
      <section
        ref={sectionRef}
        className="bg-[#FAFAFA] w-[97%] min-h-screen px-4 sm:px-6 md:px-10 pt-10 md:pt-15 pb-10 relative font-sans rounded-4xl"
      >
        {/* TOP ROW */}
        <div className="flex flex-col sm:flex-row items-start mb-6 md:mb-9">

          {/* About us button */}
          <div className="w-full sm:w-[220px] flex-shrink-0 pt-1 mb-4 sm:mb-0">
            <button className="flex items-center gap-2 group bg-transparent border-0 p-0 cursor-pointer">
              <span className="w-[26px] h-[26px] rounded-full bg-black flex items-center justify-center relative overflow-hidden flex-shrink-0">
                <BsArrowUpRight className="absolute text-white text-[11px] transition-all duration-[400ms] ease-in-out
                group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:opacity-0" />
                <BsArrowUpRight className="absolute text-white text-[11px] transition-all duration-[400ms] ease-in-out
                -translate-x-3 translate-y-3 opacity-0
                group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
              </span>
              <span className="relative overflow-hidden h-[20px] flex flex-col text-[14px] font-2xl text-black">
                <span className="transition-transform duration-[400ms] ease-in-out group-hover:-translate-y-full leading-[18px]">
                  About us
                </span>
                <span className="absolute top-full transition-transform duration-[400ms] ease-in-out group-hover:-translate-y-full leading-[18px]">
                  About us
                </span>
              </span>
            </button>
          </div>

          {/* Animated headline */}
          <h1 className="flex-1 text-[28px] sm:text-[36px] md:text-[44px] font-semibold tracking-tighter sm:px-10 md:px-30 py-2 md:py-10">
            {letters.map((item, i) => {
              if (item.char === '\n') return <br key={i} />;
              if (item.char === ' ') {
                return <span key={i} className="inline-block w-[0.27em]">&nbsp;</span>;
              }
              const idx = letterIdx++;
              return (
                <span
                  key={i}
                  ref={el => { letterEls.current[idx] = el; }}
                  className="inline transition-colors duration-100"
                  style={{ color: '#BBBBBB' }}
                >
                  {item.char}
                </span>
              );
            })}
          </h1>
        </div>

        {/* MAIN ROW */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-20 items-start">

          {/* Profile photo */}
          <div className="w-full md:w-auto md:shrink-0">
            <div className="w-full md:w-105 h-[300px] sm:h-[380px] md:h-140 rounded-[18px] overflow-hidden bg-[#1e1e2e]">
              <img
                src={profileImg}
                alt="Profile"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right panel */}
          <div className="flex-1 flex flex-col gap-1 pt-2 md:px-5 md:py-4">

            {/* Tagline */}
            <p className="text-[14px] sm:text-[16px] md:text-[20px] text-[#555555] flex flex-col tracking-tighter">
              <span className='md:ml-30'>
                <strong className="text-[#111111] font-semibold">No fluff, just results.</strong>{' '}
                <span>Thoughtful design and</span>
              </span>
              <span>tools that make your work easier. We focus on smart</span>
              <span>design and useful features, project after project.</span>
            </p>

            {/* Stats Cards */}
            <div className="flex flex-col sm:flex-row gap-2 mt-2">

              {/* Card 01 */}
              <div className="flex-1 bg-white rounded-2xl p-5 relative flex flex-col ">
                <span className="absolute top-[14px] right-[16px] text-[15px] text-[#C0C0C0] font-normal">01</span>
                <div className="text-[44px] sm:text-[52px]  text-[#111111] tracking-[-2px] leading-none mt-1">
                  50+
                </div>

              </div>

              {/* Card 02 */}
              <div className="flex-1 bg-white rounded-2xl p-5 relative flex flex-col justify-between ">
                <span className="absolute top-[14px] right-[16px] text-[15px] text-[#C0C0C0] font-normal">02</span>
                <div className="text-[44px] sm:text-[52px]  text-[#111111] tracking-[-2px] leading-none mt-1">
                  95%
                </div>
              </div>

            </div>

            {/* Bottom: description + logos */}
            <div className="flex flex-col sm:flex-row gap-2 mt-2">

              <div className="flex-1 bg-white rounded-2xl p-5 relative flex flex-col gap-50">
                <h1 className='w-full flex text-right flex-col font-sans text-[20px] font-semibold'>
                  <span>
                    Success project
                  </span>

                  <span>
                    completed
                  </span>
                </h1>
                <h1 className='text-[16px] font-sans text-[#6D6D6D]'>We’ve delivered 50+ projects that help companies generate real results.</h1>
              </div>

              <div className="flex-1 bg-white rounded-2xl p-5 relative flex flex-col gap-50">
                <h1 className='w-full flex text-right flex-col font-sans text-[20px] font-semibold'>
                  <span>Customer </span>
                  <span>satisfaction rate</span>
                </h1>
                {/* <LogoLoop /> */}
              </div>


            </div>

          </div>

        </div>

      </section>
    </div>
  );
};

export default About;