import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Marquee({
  items = [],
  speed = 10,         // seconds per full loop (higher = slower)
  gap = "2rem",
  overlayColor = "#000",  // match your background color
  overlayWidth = "10rem", // width of left/right fade
  className = "",
}) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;

    // scrollWidth has 3 copies → divide by 3 for one full set
    const singleSetWidth = track.scrollWidth / 3;

    const animation = gsap.fromTo(
      track,
      { x: 0 },
      {
        x: -singleSetWidth,
        duration: speed,
        ease: "none",
        repeat: -1,  // ✅ seamless because x resets to 0 = same visual position
      }
    );

    return () => animation.kill();
  }, [items, speed]);

  // Convert hex/color to rgba for transparent end of gradient
  const fadeLeft = `linear-gradient(to right, ${overlayColor} 0%, transparent 100%)`;
  const fadeRight = `linear-gradient(to left, ${overlayColor} 0%, transparent 100%)`;

  return (
    <div className={`relative overflow-hidden w-full ${className}`}>

      {/* ← Left dark overlay */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 h-full z-10 pointer-events-none"
        style={{ width: overlayWidth, background: fadeLeft }}
      />

      {/* Right dark overlay → */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 h-full z-10 pointer-events-none"
        style={{ width: overlayWidth, background: fadeRight }}
      />

      {/* Scrolling track — 3 copies for seamless loop */}
      <div
        ref={trackRef}
        className="flex items-center will-change-transform"
        style={{ gap }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="shrink-0">
            {item}
          </div>
        ))}
      </div>

    </div>
  );
}