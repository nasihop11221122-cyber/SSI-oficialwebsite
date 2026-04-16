import { useEffect, useRef, useCallback } from 'react'; // ✅ Added useCallback
import gsap from 'gsap';

const AnimatedNumber = ({ number, steps = 45, stepMs = 35 }) => {
  const containerRef = useRef(null);
  const currentRef = useRef(0);
  const timerRef = useRef(null);
  const hasAnimated = useRef(false);
  const isAnimatingRef = useRef(false); // ✅ Added missing ref

  const getCharWidth = useCallback((el) => {
    const s = document.createElement('span');
    const cs = getComputedStyle(el);
    s.style.cssText = `visibility:hidden;position:fixed;top:0;left:0;
      font-size:${cs.fontSize};font-family:${cs.fontFamily};
      font-variant-numeric:tabular-nums;font-weight:${cs.fontWeight};
      pointer-events:none;`;
    s.textContent = '0';
    document.body.appendChild(s);
    const w = s.getBoundingClientRect().width;
    s.remove();
    return w;
  }, []);

  const buildInitial = useCallback((el, numStr) => {
    if (!el) return;
    el.innerHTML = '';
    const cw = getCharWidth(el);
    
    numStr.split('').forEach((digit) => {
      const col = document.createElement('div');
      col.dataset.col = 'true';
      col.style.cssText = `position:relative;overflow:hidden;display:inline-block;
        height:1.2em;width:${cw}px;vertical-align:top;`;
      const span = document.createElement('span');
      span.textContent = digit;
      span.style.cssText = `position:absolute;left:0;top:0;width:100%;
        text-align:center;line-height:1.2em;`;
      gsap.set(span, { y: 0, opacity: 1 });
      col.appendChild(span);
      el.appendChild(col);
    });
  }, [getCharWidth]);

  const animateDigits = useCallback((el, fromNum, toNum) => {
    if (!el || fromNum === toNum) return;
    
    const fromStr = String(fromNum);
    const toStr = String(toNum);
    const len = Math.max(fromStr.length, toStr.length);
    const pFrom = fromStr.padStart(len, '0');
    const pTo = toStr.padStart(len, '0');
    const cw = getCharWidth(el);
    const half = Math.ceil(len / 2);
    let cols = el.querySelectorAll('[data-col]');

    // Fix: Rebuild if column count doesn't match
    if (cols.length !== len) {
      buildInitial(el, pFrom);
      cols = el.querySelectorAll('[data-col]');
      if (cols.length !== len) return;
    }

    cols.forEach((col, i) => {
      col.style.width = `${cw}px`;

      const fromTop = i >= half;
      const enterY = fromTop ? '-110%' : '110%';
      const exitY = fromTop ? '110%' : '-110%';

      const allSpans = col.querySelectorAll('span');
      const outgoing = allSpans[allSpans.length - 1];
      if (!outgoing) return;

      // Check if target digit is already correct
      if (outgoing.textContent === pTo[i]) return;

      const incoming = document.createElement('span');
      incoming.textContent = pTo[i];
      incoming.style.cssText = `position:absolute;left:0;top:0;width:100%;
        text-align:center;line-height:1.2em;`;
      gsap.set(incoming, { y: enterY, opacity: 1 });
      col.appendChild(incoming);

      gsap.killTweensOf(outgoing);

      gsap.to(outgoing, {
        y: exitY,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.inOut',
        onComplete: () => {
          if (outgoing.parentNode) outgoing.remove();
        },
      });

      gsap.to(incoming, {
        y: '0%',
        opacity: 1,
        duration: 0.7,
        ease: 'power2.inOut',
      });
    });
  }, [buildInitial, getCharWidth]);

  const startCounting = useCallback(() => {
    const el = containerRef.current;
    if (!el || isAnimatingRef.current) return;
    
    if (timerRef.current) clearInterval(timerRef.current);

    const from = currentRef.current; // 0 se shuru
    const target = number;
    
    if (from === target) return;
    
    isAnimatingRef.current = true;
    let step = 0;
    let last = from;

    timerRef.current = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      const val = Math.round(from + (target - from) * eased);

      if (val !== last) {
        animateDigits(el, last, val);
        last = val;
      }

      if (step >= steps) {
        clearInterval(timerRef.current);
        if (last !== target) {
          animateDigits(el, last, target);
        }
        currentRef.current = target;
        isAnimatingRef.current = false;
        timerRef.current = null;
      }
    }, stepMs);
  }, [number, steps, stepMs, animateDigits]);

  // Initial build with 0
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    buildInitial(el, '0');
    currentRef.current = 0;
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [buildInitial]);

  // Scroll trigger with IntersectionObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Reset animation flag if number changes
    if (number !== currentRef.current) {
      hasAnimated.current = false;
      isAnimatingRef.current = false;
      if (timerRef.current) clearInterval(timerRef.current);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          startCounting();
          observer.disconnect();
        }
      },
      { threshold: 0.3, rootMargin: '0px 0px -50px 0px' } // Better trigger timing
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [number, startCounting]);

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