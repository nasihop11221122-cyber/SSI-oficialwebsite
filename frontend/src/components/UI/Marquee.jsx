// import { useRef, useEffect } from "react";
// import gsap from "gsap";

// export default function Marquee({
//   items = [],
//   speed = 10,         // seconds per full loop (higher = slower)
//   gap = "2rem",
//   overlayColor = "#000",  // match your background color
//   overlayWidth = "10rem", // width of left/right fade
//   className = "",
// }) {
//   const trackRef = useRef(null);

//   useEffect(() => {
//     const track = trackRef.current;
//     if (!track || items.length === 0) return;

//     // scrollWidth has 3 copies → divide by 3 for one full set
//     const singleSetWidth = track.scrollWidth / 3;

//     const animation = gsap.fromTo(
//       track,
//       { x: 0 },
//       {
//         x: -singleSetWidth,
//         duration: speed,
//         ease: "none",
//         repeat: -1,  // ✅ seamless because x resets to 0 = same visual position
//       }
//     );

//     return () => animation.kill();
//   }, [items, speed]);

//   // Convert hex/color to rgba for transparent end of gradient
//   const fadeLeft = `linear-gradient(to right, ${overlayColor} 0%, transparent 100%)`;
//   const fadeRight = `linear-gradient(to left, ${overlayColor} 0%, transparent 100%)`;

//   return (
//     <div className={`relative overflow-hidden w-full ${className}`}>

//       {/* ← Left dark overlay */}
//       <div
//         aria-hidden="true"
//         className="absolute left-0 top-0 h-full z-10 pointer-events-none"
//         style={{ width: overlayWidth, background: fadeLeft }}
//       />

//       {/* Right dark overlay → */}
//       <div
//         aria-hidden="true"
//         className="absolute right-0 top-0 h-full z-10 pointer-events-none"
//         style={{ width: overlayWidth, background: fadeRight }}
//       />

//       {/* Scrolling track — 3 copies for seamless loop */}
//       <div
//         ref={trackRef}
//         className="flex items-center will-change-transform"
//         style={{ gap }}
//       >
//         {[...items, ...items, ...items].map((item, i) => (
//           <div key={i} className="shrink-0">
//             {item}
//           </div>
//         ))}
//       </div>

//     </div>
//   );
// }











// import { useRef, useEffect, useMemo } from "react";
// import gsap from "gsap";

// export default function Marquee({
//   items = [],
//   speed = 10,
//   gap = "2rem",
//   overlayColor = "#000",
//   overlayWidth = "10rem",
//   className = "",
//   blackAndWhite = true,
// }) {
//   const trackRef = useRef(null);
//   const animRef = useRef(null);

//   const tripled = useMemo(
//     () => [...items, ...items, ...items],
//     [items]
//   );

//   useEffect(() => {
//     const track = trackRef.current;
//     if (!track || items.length === 0) return;

//     // Wait one frame so layout is painted and scrollWidth is accurate
//     const raf = requestAnimationFrame(() => {
//       const singleSetWidth = track.scrollWidth / 3;

//       animRef.current?.kill();
//       animRef.current = gsap.fromTo(
//         track,
//         { x: 0 },
//         {
//           x: -singleSetWidth,
//           duration: speed,
//           ease: "none",
//           repeat: -1,
//         }
//       );
//     });

//     return () => {
//       cancelAnimationFrame(raf);
//       animRef.current?.kill();
//     };
//   }, [items, speed]);

//   const fadeLeft  = `linear-gradient(to right, ${overlayColor} 0%, transparent 100%)`;
//   const fadeRight = `linear-gradient(to left,  ${overlayColor} 0%, transparent 100%)`;

//   const bwStyle = blackAndWhite
//     ? { filter: "grayscale(100%)", transition: "filter 0.3s ease" }
//     : {};

//   return (
//     <div className={`relative overflow-hidden w-full ${className}`}>
//       <div
//         aria-hidden="true"
//         className="absolute left-0 top-0 h-full z-10 pointer-events-none"
//         style={{ width: overlayWidth, background: fadeLeft }}
//       />
//       <div
//         aria-hidden="true"
//         className="absolute right-0 top-0 h-full z-10 pointer-events-none"
//         style={{ width: overlayWidth, background: fadeRight }}
//       />

//       <div
//         ref={trackRef}
//         className="flex items-center will-change-transform"
//         style={{ gap }}
//       >
//         {tripled.map((item, i) => (
//           <div key={i} className="shrink-0" style={bwStyle}>
//             {item}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }






export default function Marquee({ items, speed = 40 }) {
  const tripled = [...items, ...items, ...items];

  return (
    <div className="relative w-full overflow-hidden py-4 grayscale-100">
      {/* <div
        className="absolute left-0 top-0 bottom-0 w-36 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #eff6ff, transparent)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-36 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #eff6ff, transparent)" }}
      /> */}

      <div
        className="flex w-max"
        style={{ animation: `marqueeRTL ${speed}s linear infinite` }}
      >
        {tripled.map((item, i) => (
          <div key={i}>
            {item.image ? (
              <div className="inline-flex items-center px-5 mx-2">
                <img
                  src={item.image}
                  alt={item.label || ""}
                  className="h-8 w-auto object-contain"
                />
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-5 py-2 mx-2 rounded-full border border-black/[0.07] backdrop-blur-md text-xs font-semibold tracking-widest uppercase whitespace-nowrap cursor-default transition-all duration-300 hover:-translate-y-1 bg-white/55 text-gray-500 hover:bg-white hover:text-gray-900">
                <span className="text-sm">{item.icon}</span>
                {item.label}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}