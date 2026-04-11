// import { useEffect, useRef } from 'react';
// import gsap from 'gsap';

// const AnimatedNumber = ({ number, steps = 45, stepMs = 35 }) => {
//   const containerRef = useRef(null);
//   const currentRef = useRef(0);
//   const timerRef = useRef(null);

//   const getCharWidth = (el) => {
//     const s = document.createElement('span');
//     const cs = getComputedStyle(el);
//     s.style.cssText = `visibility:hidden;position:fixed;top:0;left:0;
//       font-size:${cs.fontSize};font-family:${cs.fontFamily};
//       font-variant-numeric:tabular-nums;font-weight:${cs.fontWeight};`;
//     s.textContent = '0';
//     document.body.appendChild(s);
//     const w = s.getBoundingClientRect().width;
//     s.remove();
//     return w;
//   };

//   const buildInitial = (el, numStr) => {
//     el.innerHTML = '';
//     const cw = getCharWidth(el);
//     numStr.split('').forEach((digit) => {
//       const col = document.createElement('div');
//       col.dataset.col = 'true'; // ✅ FIX: selector ke liye attribute set karo
//       col.style.cssText = `position:relative;overflow:hidden;display:inline-block;
//         height:1.2em;width:${cw}px;vertical-align:top;`;
//       const span = document.createElement('span');
//       span.textContent = digit;
//       span.style.cssText =
//         'position:absolute;left:0;top:0;width:100%;text-align:center;line-height:1.2em;';
//       gsap.set(span, { y: 0, opacity: 1 });
//       col.appendChild(span);
//       el.appendChild(col);
//     });
//   };

//   const animateDigits = (el, fromNum, toNum) => {
//     const fromStr = String(fromNum);
//     const toStr = String(toNum);
//     const len = Math.max(fromStr.length, toStr.length);
//     const pFrom = fromStr.padStart(len, '0');
//     const pTo = toStr.padStart(len, '0');
//     const cw = getCharWidth(el);
//     const half = Math.ceil(len / 2);

//     const cols = el.querySelectorAll('[data-col]');

//     if (cols.length !== len) {
//       buildInitial(el, pFrom); 
//       animateDigits(el, fromNum, toNum); 
//       return;
//     }

//     cols.forEach((col, i) => {
//       col.style.width = cw + 'px';

//       const fromTop = i >= half;
//       const enterY = fromTop ? '-110%' : '110%';
//       const exitY = fromTop ? '110%' : '-110%';

//       const allSpans = col.querySelectorAll('span');
//       const outgoing = allSpans[allSpans.length - 1];
//       if (!outgoing) return;

//       const incoming = document.createElement('span');
//       incoming.textContent = pTo[i];
//       incoming.style.cssText =
//         'position:absolute;left:0;top:0;width:100%;text-align:center;line-height:1.2em;';
//       gsap.set(incoming, { y: enterY, opacity: 1 });
//       col.appendChild(incoming);

//       gsap.killTweensOf(outgoing);

//       gsap.to(outgoing, {
//         y: exitY,
//         opacity: 0,
//         duration: 0.7,
//         ease: "expo.inOut",
//         onComplete: () => outgoing.remove(),
//       });

//       gsap.to(incoming, {
//         y: "0%",
//         opacity: 1,
//         duration: 0.7,
//         ease: "expo.inOut",
//       });
//     });
//   };

//   useEffect(() => {
//     const el = containerRef.current;
//     if (!el) return;
//     buildInitial(el, '0');
//   }, []);

//   useEffect(() => {
//     const el = containerRef.current;
//     if (!el) return;

//     if (timerRef.current) clearInterval(timerRef.current);

//     const from = currentRef.current;
//     const target = number;
//     let step = 0;
//     let last = from;

//     timerRef.current = setInterval(() => {
//       step++;
//       const eased = 1 - Math.pow(1 - step / steps, 3);
//       const val = Math.round(from + (target - from) * eased);

//       if (val !== last) {
//         animateDigits(el, last, val);
//         last = val;
//       }

//       if (step >= steps) {
//         clearInterval(timerRef.current);
//         if (last !== target) animateDigits(el, last, target);
//         currentRef.current = target;
//       }
//     }, stepMs);

//     return () => clearInterval(timerRef.current);
//   }, [number]);

//   return (
//     <span
//       ref={containerRef}
//       style={{
//         display: 'inline-flex',
//         lineHeight: '1.2em',
//         fontVariantNumeric: 'tabular-nums',
//       }}
//     />
//   );
// };

// export default AnimatedNumber;


import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const AnimatedNumber = ({ number, steps = 45, stepMs = 35 }) => {
  const containerRef = useRef(null);
  const currentRef   = useRef(0);
  const timerRef     = useRef(null);
  const hasAnimated  = useRef(false); // ✅ sirf ek baar animate ho

  const getCharWidth = (el) => {
    const s = document.createElement('span');
    const cs = getComputedStyle(el);
    s.style.cssText = `visibility:hidden;position:fixed;top:0;left:0;
      font-size:${cs.fontSize};font-family:${cs.fontFamily};
      font-variant-numeric:tabular-nums;font-weight:${cs.fontWeight};`;
    s.textContent = '0';
    document.body.appendChild(s);
    const w = s.getBoundingClientRect().width;
    s.remove();
    return w;
  };

  const buildInitial = (el, numStr) => {
    el.innerHTML = '';
    const cw = getCharWidth(el);
    numStr.split('').forEach((digit) => {
      const col = document.createElement('div');
      col.dataset.col = 'true';
      col.style.cssText = `position:relative;overflow:hidden;display:inline-block;
        height:1.2em;width:${cw}px;vertical-align:top;`;
      const span = document.createElement('span');
      span.textContent = digit;
      span.style.cssText =
        'position:absolute;left:0;top:0;width:100%;text-align:center;line-height:1.2em;';
      gsap.set(span, { y: 0, opacity: 1 });
      col.appendChild(span);
      el.appendChild(col);
    });
  };

  const animateDigits = (el, fromNum, toNum) => {
    const fromStr = String(fromNum);
    const toStr   = String(toNum);
    const len     = Math.max(fromStr.length, toStr.length);
    const pFrom   = fromStr.padStart(len, '0');
    const pTo     = toStr.padStart(len, '0');
    const cw      = getCharWidth(el);
    const half    = Math.ceil(len / 2);
    const cols    = el.querySelectorAll('[data-col]');

    if (cols.length !== len) {
      buildInitial(el, pFrom);
      animateDigits(el, fromNum, toNum);
      return;
    }

    cols.forEach((col, i) => {
      col.style.width = cw + 'px';

      const fromTop = i >= half;
      const enterY  = fromTop ? '-110%' : '110%';
      const exitY   = fromTop ?  '110%' : '-110%';

      const allSpans = col.querySelectorAll('span');
      const outgoing = allSpans[allSpans.length - 1];
      if (!outgoing) return;

      const incoming = document.createElement('span');
      incoming.textContent = pTo[i];
      incoming.style.cssText =
        'position:absolute;left:0;top:0;width:100%;text-align:center;line-height:1.2em;';
      gsap.set(incoming, { y: enterY, opacity: 1 });
      col.appendChild(incoming);

      gsap.killTweensOf(outgoing);

      gsap.to(outgoing, {
        y: exitY,
        opacity: 0,
        duration: 0.7,
        ease: 'expo.inOut',
        onComplete: () => outgoing.remove(),
      });

      gsap.to(incoming, {
        y: '0%',
        opacity: 1,
        duration: 0.7,
        ease: 'expo.inOut',
      });
    });
  };

  const startCounting = () => {
    const el = containerRef.current;
    if (!el) return;
    if (timerRef.current) clearInterval(timerRef.current);

    const from   = currentRef.current; // 0 se shuru
    const target = number;
    let step = 0;
    let last = from;

    timerRef.current = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      const val   = Math.round(from + (target - from) * eased);

      if (val !== last) {
        animateDigits(el, last, val);
        last = val;
      }

      if (step >= steps) {
        clearInterval(timerRef.current);
        if (last !== target) animateDigits(el, last, target);
        currentRef.current = target;
      }
    }, stepMs);
  };

  // ✅ Initial build — 0 se shuru
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    buildInitial(el, '0');
  }, []);

  // ✅ Scroll trigger — IntersectionObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true; // dubara animate na ho
          startCounting();
          observer.disconnect(); // observer ki zaroorat nahi ab
        }
      },
      {
        threshold: 0.3, // 30% element visible ho tab trigger
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [number]); // number change hone par nayi value ke liye ready raho

  return (
    <span
      ref={containerRef}
      style={{
        display: 'inline-flex',
        lineHeight: '1.2em',
        fontVariantNumeric: 'tabular-nums',
      }}
    />
  );
};

export default AnimatedNumber;