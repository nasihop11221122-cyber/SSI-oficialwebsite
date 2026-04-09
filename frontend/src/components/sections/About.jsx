import React, { useEffect, useRef, useState, useCallback } from 'react';
import { BsArrowUpRight } from 'react-icons/bs';
import profileImg from '../../../public/images/about.png';
// import LogoLoop from './LogoLoop';

const LINES = [
  'Results for every project,',
  'with a focus on design and functionality',
];

const logos = ['sparklē', 'swift▸', '𝍄 innovio', 'sparklē', 'swift▸', '𝍄 innovio']

// ── Counting Animation Hook ──────────────────────────────────────────────────
function useCountUp(target, duration = 1800, started = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setValue(target);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);
  return value;
}

const About = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const [letters, setLetters] = useState([]);
  const letterEls = useRef([]);
  const [statsVisible, setStatsVisible] = useState(false);

  // counting animation values
  const projects = useCountUp(50, 1600, statsVisible);
  const satisfaction = useCountUp(95, 1800, statsVisible);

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

  // Scroll-driven letter paint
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

  // IntersectionObserver for stats counting trigger
  useEffect(() => {
    if (!statsRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  let letterIdx = 0;

  return (
    <div className='flex items-center justify-center'>
      <section
        ref={sectionRef}
        className="bg-[#FAFAFA] w-[97%] min-h-screen px-4 sm:px-6 md:px-10 pt-10 md:pt-15 pb-10 relative font-sans rounded-4xl"
      >
        {/* ── TOP ROW ─────────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-start mb-6 md:mb-9">

          {/* About us button */}
          <div className="w-full sm:w-[220px] flex-shrink-0 pt-1 mb-4 sm:mb-0 flex sm:block justify-center">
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
          <h1 className="flex-1 text-[26px] sm:text-[34px] md:text-[44px] font-semibold tracking-tighter text-center sm:text-left sm:px-6 md:px-30 py-2 md:py-10 leading-tight">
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

        {/* ── MAIN ROW ─────────────────────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-20 items-start">

          {/* Profile photo */}
          <div className="w-full md:w-auto md:shrink-0">
            <div className="w-full md:w-105 h-[340px] sm:h-[420px] md:h-140 rounded-[18px] overflow-hidden bg-[#1e1e2e]">
              <img
                src={profileImg}
                alt="Profile"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right panel */}
          <div className="flex-1 flex flex-col gap-2 pt-2 md:px-5 md:py-4">

            {/* Tagline */}
            <p className="text-[14px] sm:text-[15px] md:text-[20px] text-[#555555] flex flex-col tracking-tighter leading-relaxed">
              <span className='md:ml-30'>
                <strong className="text-[#111111] font-semibold">No fluff, just results.</strong>{' '}
                <span>Thoughtful design and</span>
              </span>
              <span>tools that make your work easier. We focus on smart</span>
              <span>design and useful features, project after project.</span>
            </p>

            {/* ── Stats Cards ─────────────────────────────────────────────── */}
            <div ref={statsRef} className="flex flex-row gap-2 mt-3">

              {/* Card 01 — 50+ */}
              <div className="flex-1 bg-white rounded-2xl p-4 sm:p-5 relative flex flex-col">
                <span className="absolute top-[14px] right-[16px] text-[13px] sm:text-[15px] text-[#C0C0C0] font-normal">01</span>
                <div className="text-[38px] sm:text-[48px] md:text-[52px] text-[#111111] tracking-[-2px] leading-none mt-1 tabular-nums">
                  {projects}+
                </div>
              </div>

              {/* Card 02 — 95% */}
              <div className="flex-1 bg-white rounded-2xl p-4 sm:p-5 relative flex flex-col">
                <span className="absolute top-[14px] right-[16px] text-[13px] sm:text-[15px] text-[#C0C0C0] font-normal">02</span>
                <div className="text-[38px] sm:text-[48px] md:text-[52px] text-[#111111] tracking-[-2px] leading-none mt-1 tabular-nums">
                  {satisfaction}%
                </div>
              </div>

            </div>

            {/* ── Bottom cards ────────────────────────────────────────────── */}
            <div className="flex flex-row gap-2 mt-2">

              {/* Success project completed */}
              <div className="flex-1 bg-white rounded-2xl p-4 sm:p-5 relative flex flex-col justify-between min-h-[120px] sm:min-h-[140px]">
                <h2 className='w-full flex text-right flex-col font-sans text-[16px] sm:text-[18px] md:text-[20px] font-semibold leading-snug'>
                  <span>Success project</span>
                  <span>completed</span>
                </h2>
                <p className='text-[13px] sm:text-[14px] md:text-[16px] font-sans text-[#6D6D6D] mt-45'>
                  We've delivered 50+ projects that help companies generate real results.
                </p>
              </div>

              {/* Customer satisfaction rate */}
              <div className="flex-1 bg-white rounded-2xl p-4 sm:p-5 relative flex flex-col justify-between min-h-[120px] sm:min-h-[140px] overflow-hidden">
                <h2 className='w-full flex text-right flex-col font-sans text-[16px] sm:text-[18px] md:text-[20px] font-semibold leading-snug'>
                  <span>Customer</span>
                  <span>satisfaction rate</span>
                </h2>

                {/* <div className="marquee-content flex items-center w-max "
                  style={{
                    animation: 'marquee 8s linear infinite',
                  }}
                >
                  {[...logos, ...logos].map((logo, i) => (
                    <span
                      key={i}
                      className="text-[12px] sm:text-[13px] text-[#888] font-medium tracking-tight whitespace-nowrap mr-1 "
                    >
                      {logo}
                    </span>
                  ))}
                </div> */}
              </div>

            </div>

          </div>
        </div>

      </section>
    </div>
  );
};

export default About;