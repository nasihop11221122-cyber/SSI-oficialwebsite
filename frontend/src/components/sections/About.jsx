import React, { useEffect, useRef, useState, useCallback } from 'react';
import { BsArrowUpRight } from 'react-icons/bs';
import gsap from 'gsap';
import { FaReact } from "react-icons/fa6";
import { FaCss } from "react-icons/fa6";
import { BsFiletypeHtml } from "react-icons/bs";
import { IoLogoJavascript } from "react-icons/io5";
import AnimatedNumber from '../../hooks/AnimatedNumber';
import ScrollReveal from '../../hooks/ScrollReveal';

const LINES = [
  'Results for every project,',
  'with a focus on design and functionality',
];

const logos = [<FaReact />, <FaCss />, <BsFiletypeHtml />, <IoLogoJavascript />]

const About = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const [letters, setLetters] = useState([]);
  const letterEls = useRef([]);

  const imgWrapRef = useRef(null);
  const buttonRef = useRef(null);
  const headingRef = useRef(null);
  const descRef = useRef(null);
  const statsCardRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const chars = [];
    LINES.forEach((line, li) => {
      if (li > 0) chars.push({ char: '\n' });
      for (const ch of line) chars.push({ char: ch });
    });
    setLetters(chars);
  }, []);

  // Scroll triggered section animations
  useEffect(() => {
    const targets = [buttonRef, headingRef, descRef, statsCardRef];

    targets.forEach(r => {
      if (r.current) gsap.set(r.current, { opacity: 0, y: 30 });
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;

          gsap.to(buttonRef.current, {
            opacity: 1, y: 0,
            duration: 0.7, ease: 'power2.out', delay: 0.4,
          });

          gsap.to(headingRef.current, {
            opacity: 1, y: 0,
            duration: 0.8, ease: 'power2.out', delay: 0.55,
          });

          gsap.to(descRef.current, {
            opacity: 1, y: 0,
            duration: 0.8, ease: 'power2.out', delay: 0.7,
          });

          gsap.to(statsCardRef.current, {
            opacity: 1, y: 0,
            duration: 0.85, ease: 'power2.out', delay: 0.85,
          });

          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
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
        className="bg-[#FAFAFA] w-[97%] min-h-screen px-4 sm:px-6 md:px-10 pt-10 md:pt-15 pb-10 relative rounded-4xl"
      >
        <div className="flex flex-col sm:flex-row items-start mb-6 md:mb-9">

          <div ref={buttonRef} className="w-full sm:w-55 shrink-0 pt-1 mb-4 sm:mb-0 flex sm:block justify-center">
            <button className="flex items-center gap-2 group bg-transparent border-0 p-0 cursor-pointer">
              <span className="w-8 h-8 rounded-full bg-black flex items-center justify-center relative overflow-hidden shrink-0">
                <BsArrowUpRight className="absolute text-white text-[11px] transition-all duration-400 ease-in-out
                group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:opacity-0" />
                <BsArrowUpRight className="absolute text-white text-[11px] transition-all duration-400 ease-in-out
                -translate-x-3 translate-y-3 opacity-0
                group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
              </span>
              <span className="relative overflow-hidden h-5 flex flex-col text-[14px] text-black">
                <span className="transition-transform duration-400 ease-in-out group-hover:-translate-y-full leading-4.5">
                  About us
                </span>
                <span className="absolute top-full transition-transform duration-400 ease-in-out group-hover:-translate-y-full leading-4.5">
                  About us
                </span>
              </span>
            </button>
          </div>

          <h1 ref={headingRef} className="flex-1 text-6.5 sm:text-[34px] md:text-[44px] tracking-tighter text-center sm:text-left sm:px-6 md:px-30 py-2 md:py-10 leading-tight">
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

        <div className="flex flex-col md:flex-row gap-6 md:gap-20 items-start">

          {/* ── ScrollReveal image wrap ── */}
          <div className="w-full md:w-auto md:shrink-0">
            <ScrollReveal className="w-full md:w-105 h-85 sm:h-105 md:h-140 rounded-3xl overflow-hidden bg-[#1e1e2e]">
              <img
                src={'/images/about.png'}
                alt="Profile"
                className="w-full h-full object-cover object-top"
              />
            </ScrollReveal>
          </div>

          <div className="flex-1 flex flex-col gap-2 pt-2 md:px-5 md:py-4">

            <p ref={descRef} className="text-[14px] sm:text-[15px] md:text-[20px] text-[#555555] flex flex-col tracking-tighter leading-relaxed">
              <span className='md:ml-30'>
                <strong className="text-[#111111] font-semibold">No fluff, just results.</strong>{' '}
                <span>Thoughtful design and</span>
              </span>
              <span>tools that make your work easier. We focus on smart</span>
              <span>design and useful features, project after project.</span>
            </p>

            <div ref={statsCardRef}>
              <div className="bg-[#f9f9f9] p-8" ref={statsRef}>
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-1">

                  <div className="flex-1 flex flex-col gap-1">
                    <div className="bg-white rounded-2xl px-3 py-2 flex justify-between items-start h-20">
                      <span className="text-5xl font-medium text-gray-800 flex items-baseline gap-0.5">
                        <AnimatedNumber number={50} />
                        <span>+</span>
                      </span>
                      <span className="text-gray-400 text-sm font-mono">01</span>
                    </div>
                    <div className="bg-white rounded-2xl p-8 flex flex-col justify-between h-80">
                      <div className="text-right">
                        <h3 className="text-xl font-medium text-gray-800 leading-tight">Success project <br /> completed</h3>
                      </div>
                      <p className="text-gray-500 text-sm max-w-50">
                        We've delivered 50+ projects that help companies generate real results.
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-1">
                    <div className="bg-white rounded-2xl px-3 py-2 flex justify-between items-start h-20">
                      <span className="text-5xl font-medium text-gray-800 flex items-baseline gap-0.5">
                        <AnimatedNumber number={95} />
                        <span>%</span>
                      </span>
                      <span className="text-gray-400 text-sm font-mono">02</span>
                    </div>
                    <div className="bg-white rounded-2xl p-8 flex flex-col justify-between h-80 w-80">
                      <div className="text-right">
                        <h3 className="text-xl font-medium text-gray-800 leading-tight">Customer <br /> satisfaction rate</h3>
                      </div>
                      <div className="flex items-center opacity-60 grayscale mt-auto overflow-hidden relative w-full">
                        <div
                          className="marquee-content flex items-center w-max"
                          style={{ animation: 'marquee 12s linear infinite' }}
                        >
                          {[...logos, ...logos].map((logo, i) => (
                            <div key={i} className="inline-block mr-8 text-xl sm:text-xl text-[#888] font-medium tracking-tight whitespace-nowrap">
                              {logo}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default About;