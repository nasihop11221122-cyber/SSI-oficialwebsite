import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Marquee({
  items = [],
  speed = 5, // ⬅️ now SAME as your original
  gap = "2rem",
  className = "",
}) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;

    const totalWidth = track.scrollWidth / 2;

    const animation = gsap.fromTo(
      track,
      { x: 0 },
      {
        x: -totalWidth,
        duration: speed, // ✅ SAME SPEED FEEL
        ease: "none",
        repeat: -1,
      }
    );

    return () => animation.kill();
  }, [items, speed]);

  return (
    <div className={`overflow-hidden w-full ${className}`}>
      <div
        ref={trackRef}
        className="flex items-center will-change-transform"
        style={{ gap }}
      >
        {[...items, ...items].map((item, i) => (
          <div key={i} className="shrink-0">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}