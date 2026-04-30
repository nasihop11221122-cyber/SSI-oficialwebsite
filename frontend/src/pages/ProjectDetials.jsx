// // import React, { useState, useEffect, useRef, useCallback } from "react";
// // import { useSearchParams, useNavigate, useParams } from "react-router-dom";
// // import { ProjectsFullData } from "../constants/Projectsdata";

// // /* ─────────────────────────────────────────────
// //    ImageSlider
// //    - Accepts images[] array
// //    - Filters out empty strings automatically
// //    - If no valid images → renders nothing (zero errors)
// //    - Auto-advances every 4 s; dots + arrows
// //    - Height/width fully controlled by parent wrapper div
// // ───────────────────────────────────────────── */
// // function ImageSlider({ images = [] }) {
// //   const validImages = images.filter(
// //     (src) => typeof src === "string" && src.trim() !== ""
// //   );
// //   const [current, setCurrent] = useState(0);
// //   const timerRef = useRef(null);

// //   const goTo = useCallback(
// //     (idx) => setCurrent((idx + validImages.length) % validImages.length),
// //     [validImages.length]
// //   );

// //   // auto-advance — only when more than 1 image
// //   useEffect(() => {
// //     if (validImages.length <= 1) return;
// //     timerRef.current = setInterval(() => {
// //       setCurrent((prev) => (prev + 1) % validImages.length);
// //     }, 4000);
// //     return () => clearInterval(timerRef.current);
// //   }, [validImages.length]);

// //   const handleManual = (idx) => {
// //     clearInterval(timerRef.current);
// //     goTo(idx);
// //     // restart auto-advance after manual interaction
// //     timerRef.current = setInterval(() => {
// //       setCurrent((prev) => (prev + 1) % validImages.length);
// //     }, 4000);
// //   };

// //   // ── No valid images → render nothing, no errors ──
// //   if (validImages.length === 0) return null;

// //   return (
// //     <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-lg">
// //       {/* ── Slide track ── */}
// //       <div
// //         className="flex h-full"
// //         style={{
// //           transform: `translateX(-${current * 100}%)`,
// //           transition: "transform 0.65s cubic-bezier(0.77,0,0.175,1)",
// //         }}
// //       >
// //         {validImages.map((src, i) => (
// //           <img
// //             key={i}
// //             src={src}
// //             alt={`Screenshot ${i + 1}`}
// //             draggable={false}
// //             className="flex-shrink-0 w-full h-full object-cover select-none"
// //             style={{
// //               transform: i === current ? "scale(1.03)" : "scale(1)",
// //               transition: "transform 8s linear",
// //             }}
// //           />
// //         ))}
// //       </div>

// //       {/* ── Bottom gradient ── */}
// //       <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />

// //       {/* ── Counter ── */}
// //       {validImages.length > 1 && (
// //         <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm text-gray-600 tracking-wider">
// //           <span className="text-indigo-600">{String(current + 1).padStart(2, "0")}</span>
// //           {" / "}
// //           {String(validImages.length).padStart(2, "0")}
// //         </div>
// //       )}

// //       {/* ── Arrows ── */}
// //       {validImages.length > 1 && (
// //         <>
// //           <button
// //             onClick={() => handleManual(current - 1)}
// //             aria-label="Previous slide"
// //             className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow text-gray-700 hover:bg-indigo-600 hover:text-white transition-all duration-200 text-lg leading-none"
// //           >
// //             ‹
// //           </button>
// //           <button
// //             onClick={() => handleManual(current + 1)}
// //             aria-label="Next slide"
// //             className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow text-gray-700 hover:bg-indigo-600 hover:text-white transition-all duration-200 text-lg leading-none"
// //           >
// //             ›
// //           </button>
// //         </>
// //       )}

// //       {/* ── Dots ── */}
// //       {validImages.length > 1 && (
// //         <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
// //           {validImages.map((_, i) => (
// //             <button
// //               key={i}
// //               onClick={() => handleManual(i)}
// //               aria-label={`Go to slide ${i + 1}`}
// //               className="h-[7px] rounded-full transition-all duration-300 focus:outline-none"
// //               style={{
// //                 width: i === current ? "24px" : "7px",
// //                 background:
// //                   i === current
// //                     ? "#6366f1"
// //                     : "rgba(255,255,255,0.55)",
// //                 boxShadow:
// //                   i === current
// //                     ? "0 0 8px rgba(99,102,241,0.65)"
// //                     : "none",
// //               }}
// //             />
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // /* ─────────────────────────────────────────────
// //    FeatureCard
// // ───────────────────────────────────────────── */
// // function FeatureCard({ number, title, caption }) {
// //   return (
// //     <div className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
// //       {/* left accent line on hover */}
// //       <div
// //         className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r opacity-0 group-hover:opacity-100 transition-opacity duration-300"
// //         style={{ background: "linear-gradient(to bottom, #6366f1, #a855f7)" }}
// //       />
// //       <span className="block text-[10px] font-bold tracking-[0.22em] uppercase text-indigo-400 mb-3">
// //         {String(number).padStart(2, "0")}
// //       </span>
// //       <h3 className="font-bold text-gray-900 text-[15px] leading-snug tracking-tight mb-2">
// //         {title}
// //       </h3>
// //       <p className="text-gray-400 text-sm leading-relaxed font-light">
// //         {caption}
// //       </p>
// //     </div>
// //   );
// // }

// // /* ─────────────────────────────────────────────
// //    StatRow
// // ───────────────────────────────────────────── */
// // function StatRow({ label, value, badge }) {
// //   return (
// //     <div className="flex items-center justify-between py-3.5 border-b border-gray-100 last:border-0">
// //       <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-gray-400">
// //         {label}
// //       </span>
// //       {badge ? (
// //         <span className="text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200 px-3 py-1 rounded-full">
// //           {value}
// //         </span>
// //       ) : (
// //         <span className="text-sm font-semibold text-gray-800">{value}</span>
// //       )}
// //     </div>
// //   );
// // }

// // /* ─────────────────────────────────────────────
// //    ProjectDetails — main exported page

// //    Usage in router:
// //      <Route path="/projects/details" element={<ProjectDetails projectsData={ProjectsFullData} />} />

// //    Navigate to it:
// //      navigate(`/projects/details?id=${project.id}`)
// //    OR link:
// //      <Link to={`/projects/details?id=${project.id}`}>View</Link>
// // ───────────────────────────────────────────── */
// // export default function ProjectDetails({ }) {
// //   let projectsData = ProjectsFullData
// //   const params = useParams();
// //   const navigate = useNavigate();
// //   const id = params.id;

// //   const project = projectsData.find(
// //     (p) => {
// //       return Number(p.id) === Number(id)
// //     }
// //   );


// //   /* ── 404 state ── */
// //   if (!project) {
// //     return (
// //       <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4 px-6">
// //         <p className="text-[6rem] font-black text-indigo-100 leading-none select-none">
// //           404
// //         </p>
// //         <p className="text-gray-500 text-lg font-medium">Project not found.</p>
// //         <p className="text-gray-400 text-sm">
// //           {id ? `No project with id "${id}"` : "No id provided in URL."}
// //         </p>
// //         <button
// //           onClick={() => navigate(-1)}
// //           className="mt-3 flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
// //         >
// //           ← Go Back
// //         </button>
// //       </div>
// //     );
// //   }

// //   const screenshots = project.screenshots ?? [];
// //   const hasValidImages = screenshots.some(
// //     (s) => typeof s === "string" && s.trim() !== ""
// //   );

// //   return (
// //     <div
// //       className="min-h-screen bg-[#f6f6fb]"
// //       style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
// //     >
// //       {/* Fonts */}
// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@600;700&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300&display=swap');
// //       `}</style>

// //       {/* ════════════════════════════════════
// //           STICKY NAV BAR
// //       ════════════════════════════════════ */}
// //       <header className="sticky top-0 z-50 bg-white/75 backdrop-blur-md border-b border-gray-100 shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
// //         <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
// //           <button
// //             onClick={() => navigate(-1)}
// //             className="group flex items-center gap-2.5 text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors duration-200"
// //           >
// //             <span className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 group-hover:border-indigo-300 group-hover:bg-indigo-50 transition-all duration-200 text-base">
// //               ←
// //             </span>
// //             <span className="hidden sm:inline">Back to Projects</span>
// //           </button>

// //           <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-500 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full">
// //             {project.category}
// //           </span>
// //         </div>
// //       </header>

// //       {/* ════════════════════════════════════
// //           HERO — two-column layout
// //       ════════════════════════════════════ */}
// //       <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-6">
// //         <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 xl:gap-12 items-start">

// //           {/* ── Left col: meta + description ── */}
// //           <div className="lg:col-span-2 lg:sticky lg:top-[76px]">
// //             {/* eyebrow */}
// //             <div className="flex items-center gap-2.5 mb-5">
// //               <div className="w-5 h-px bg-indigo-400" />
// //               <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-indigo-500">
// //                 {project.category}
// //               </span>
// //             </div>

// //             {/* title */}
// //             <h1
// //               className="text-4xl xl:text-5xl font-bold text-gray-900 leading-tight tracking-tight mb-5"
// //               style={{ fontFamily: "'Clash Display', sans-serif" }}
// //             >
// //               {project.name}
// //             </h1>

// //             {/* description */}
// //             <p className="text-gray-500 text-[15px] leading-relaxed font-light mb-8">
// //               {project.description}
// //             </p>

// //             {/* stats card */}
// //             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 pt-2 pb-1">
// //               <StatRow label="Project" value={project.name} />
// //               <StatRow label="Category" value={project.category} />
// //               <StatRow
// //                 label="Features"
// //                 value={`${project.features?.length ?? 0} modules`}
// //               />
// //               <StatRow label="Status" value="Completed ✦" badge />
// //             </div>
// //           </div>

// //           {/* ── Right col: slider or placeholder ── */}
// //           <div className="lg:col-span-3">
// //             {hasValidImages ? (
// //               /* Height is set here — slider fills 100% of this box */
// //               <div className="w-full h-[400px] md:h-[480px] lg:h-[520px]">
// //                 <ImageSlider images={screenshots} />
// //               </div>
// //             ) : (
// //               /* No images yet — elegant placeholder, zero errors */
// //               <div className="w-full h-[400px] md:h-[480px] lg:h-[520px] rounded-2xl border-2 border-dashed border-indigo-200 bg-gradient-to-br from-indigo-50 to-violet-50 flex flex-col items-center justify-center gap-4 text-indigo-300 select-none">
// //                 <svg
// //                   width="52"
// //                   height="52"
// //                   viewBox="0 0 24 24"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   strokeWidth="1"
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                 >
// //                   <rect x="3" y="3" width="18" height="18" rx="2" />
// //                   <circle cx="8.5" cy="8.5" r="1.5" />
// //                   <polyline points="21 15 16 10 5 21" />
// //                 </svg>
// //                 <div className="text-center">
// //                   <p className="text-sm font-semibold text-indigo-400 tracking-wide">
// //                     Screenshots coming soon
// //                   </p>
// //                   <p className="text-xs text-indigo-300 mt-1">
// //                     Slider will appear automatically once images are added
// //                   </p>
// //                 </div>
// //               </div>
// //             )}
// //           </div>

// //         </div>
// //       </section>

// //       {/* ════════════════════════════════════
// //           DIVIDER
// //       ════════════════════════════════════ */}
// //       <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-10 mb-10">
// //         <div className="flex items-center gap-4">
// //           <div className="flex-1 h-px bg-gray-200" />
// //           <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 whitespace-nowrap">
// //             Key Features
// //           </span>
// //           <div className="flex-1 h-px bg-gray-200" />
// //         </div>
// //       </div>

// //       {/* ════════════════════════════════════
// //           FEATURES GRID
// //       ════════════════════════════════════ */}
// //       <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
// //         <div className="mb-8">
// //           <h2
// //             className="text-2xl xl:text-3xl font-bold text-gray-900 tracking-tight"
// //             style={{ fontFamily: "'Clash Display', sans-serif" }}
// //           >
// //             What's Included
// //           </h2>
// //           <p className="text-gray-400 text-sm mt-1 font-light">
// //             {project.features?.length ?? 0} capabilities built into this project
// //           </p>
// //         </div>

// //         {project.features && project.features.length > 0 ? (
// //           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
// //             {project.features.map((feat, i) => (
// //               <FeatureCard
// //                 key={i}
// //                 number={i + 1}
// //                 title={feat.title}
// //                 caption={feat.caption}
// //               />
// //             ))}
// //           </div>
// //         ) : (
// //           <p className="text-gray-400 text-sm italic">
// //             No features listed for this project yet.
// //           </p>
// //         )}
// //       </section>
// //     </div>
// //   );
// // }















// import React, { useState, useEffect, useRef, useCallback } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { ProjectsFullData } from "../constants/Projectsdata";

// /* ─────────────────────────────────────────────
//    CompoundCarousel
//    Full-viewport-width cinematic carousel
//    Passes ALL images; shows main + side previews
// ───────────────────────────────────────────── */
// function CompoundCarousel({ images = [] }) {
//   const valid = images.filter((s) => typeof s === "string" && s.trim() !== "");
//   const [active, setActive] = useState(0);
//   const [dragging, setDragging] = useState(false);
//   const [dragStart, setDragStart] = useState(0);
//   const timerRef = useRef(null);

//   const goTo = useCallback(
//     (i) => setActive((i + valid.length) % valid.length),
//     [valid.length]
//   );

//   const startAuto = useCallback(() => {
//     clearInterval(timerRef.current);
//     if (valid.length > 1) {
//       timerRef.current = setInterval(
//         () => setActive((p) => (p + 1) % valid.length),
//         5000
//       );
//     }
//   }, [valid.length]);

//   useEffect(() => {
//     startAuto();
//     return () => clearInterval(timerRef.current);
//   }, [startAuto]);

//   const manual = (i) => {
//     clearInterval(timerRef.current);
//     goTo(i);
//     startAuto();
//   };

//   const onDragStart = (clientX) => {
//     setDragging(true);
//     setDragStart(clientX);
//   };
//   const onDragEnd = (clientX) => {
//     if (!dragging) return;
//     setDragging(false);
//     const delta = dragStart - clientX;
//     if (Math.abs(delta) > 50) manual(active + (delta > 0 ? 1 : -1));
//   };

//   if (valid.length === 0) {
//     return (
//       <div className="w-full h-[480px] rounded-3xl border-2 border-dashed border-indigo-200 bg-gradient-to-br from-slate-50 to-indigo-50 flex flex-col items-center justify-center gap-4 select-none">
//         <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center">
//           <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
//             <rect x="3" y="3" width="18" height="18" rx="2" />
//             <circle cx="8.5" cy="8.5" r="1.5" />
//             <polyline points="21 15 16 10 5 21" />
//           </svg>
//         </div>
//         <p className="text-sm font-semibold text-indigo-400 tracking-wide">Screenshots coming soon</p>
//         <p className="text-xs text-indigo-300">Images will appear here automatically</p>
//       </div>
//     );
//   }

//   /* indices for side previews */
//   const prev = (active - 1 + valid.length) % valid.length;
//   const next = (active + 1) % valid.length;

//   return (
//     <div className="w-full select-none">
//       {/* ── Main stage ── */}
//       <div
//         className="relative w-full overflow-hidden rounded-3xl"
//         style={{ height: "clamp(280px, 48vw, 560px)", cursor: dragging ? "grabbing" : "grab" }}
//         onMouseDown={(e) => onDragStart(e.clientX)}
//         onMouseUp={(e) => onDragEnd(e.clientX)}
//         onMouseLeave={() => setDragging(false)}
//         onTouchStart={(e) => onDragStart(e.touches[0].clientX)}
//         onTouchEnd={(e) => onDragEnd(e.changedTouches[0].clientX)}
//       >
//         {valid.map((src, i) => (
//           <img
//             key={i}
//             src={src}
//             alt={`Screenshot ${i + 1}`}
//             draggable={false}
//             className="absolute inset-0 w-full h-full object-cover"
//             style={{
//               opacity: i === active ? 1 : 0,
//               transform: i === active ? "scale(1)" : "scale(1.04)",
//               transition: "opacity 0.7s cubic-bezier(0.4,0,0.2,1), transform 0.7s cubic-bezier(0.4,0,0.2,1)",
//               zIndex: i === active ? 1 : 0,
//             }}
//           />
//         ))}

//         {/* gradient overlays */}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none z-10" />
//         <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none z-10" />

//         {/* counter badge */}
//         {valid.length > 1 && (
//           <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-widest">
//             <span className="text-indigo-300">{String(active + 1).padStart(2, "0")}</span>
//             <span className="text-white/40">/</span>
//             <span>{String(valid.length).padStart(2, "0")}</span>
//           </div>
//         )}

//         {/* arrow buttons */}
//         {valid.length > 1 && (
//           <>
//             <button
//               onClick={() => manual(active - 1)}
//               className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white/35 transition-all duration-200 text-lg"
//               aria-label="Previous"
//             >
//               ‹
//             </button>
//             <button
//               onClick={() => manual(active + 1)}
//               className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white/35 transition-all duration-200 text-lg"
//               aria-label="Next"
//             >
//               ›
//             </button>
//           </>
//         )}

//         {/* progress bar */}
//         {valid.length > 1 && (
//           <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/15 z-20">
//             <div
//               className="h-full bg-indigo-400 transition-all duration-300"
//               style={{ width: `${((active + 1) / valid.length) * 100}%` }}
//             />
//           </div>
//         )}
//       </div>

//       {/* ── Thumbnail strip — ALL images ── */}
//       {valid.length > 1 && (
//         <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
//           {valid.map((src, i) => (
//             <button
//               key={i}
//               onClick={() => manual(i)}
//               className="flex-shrink-0 relative rounded-xl overflow-hidden transition-all duration-300 focus:outline-none"
//               style={{
//                 width: i === active ? "80px" : "60px",
//                 height: "48px",
//                 opacity: i === active ? 1 : 0.5,
//                 boxShadow: i === active ? "0 0 0 2.5px #6366f1" : "none",
//               }}
//               aria-label={`Go to image ${i + 1}`}
//             >
//               <img src={src} alt="" draggable={false} className="w-full h-full object-cover" />
//               {i === active && (
//                 <div className="absolute inset-0 bg-indigo-500/15" />
//               )}
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────
//    FeatureCard — 2026 glassmorphism style
// ───────────────────────────────────────────── */
// function FeatureCard({ number, title, caption }) {
//   return (
//     <div
//       className="group relative rounded-2xl p-5 overflow-hidden cursor-default transition-all duration-500 hover:-translate-y-1"
//       style={{
//         background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,248,255,0.95) 100%)",
//         border: "1px solid rgba(99,102,241,0.12)",
//         boxShadow: "0 2px 16px rgba(99,102,241,0.06), 0 1px 2px rgba(0,0,0,0.04)",
//       }}
//     >
//       {/* glow on hover */}
//       <div
//         className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
//         style={{
//           background: "radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.08) 0%, transparent 65%)",
//         }}
//       />

//       {/* top line accent */}
//       <div
//         className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
//         style={{ background: "linear-gradient(to right, transparent, #6366f1, transparent)" }}
//       />

//       {/* number */}
//       <div className="flex items-start justify-between mb-4">
//         <span
//           className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[11px] font-black tracking-wider text-indigo-600"
//           style={{ background: "rgba(99,102,241,0.1)" }}
//         >
//           {String(number).padStart(2, "0")}
//         </span>
//         <svg
//           className="w-4 h-4 text-indigo-200 group-hover:text-indigo-400 transition-colors duration-300 mt-0.5"
//           viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"
//         >
//           <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
//         </svg>
//       </div>

//       <h3 className="font-bold text-gray-900 text-[14px] leading-snug tracking-tight mb-2">
//         {title}
//       </h3>
//       <p className="text-gray-400 text-[13px] leading-relaxed font-light">
//         {caption}
//       </p>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────
//    ProjectInfoPill
// ───────────────────────────────────────────── */
// function InfoPill({ icon, label, value }) {
//   return (
//     <div
//       className="flex items-center gap-3 px-4 py-3 rounded-2xl"
//       style={{
//         background: "rgba(255,255,255,0.85)",
//         border: "1px solid rgba(99,102,241,0.1)",
//         backdropFilter: "blur(8px)",
//       }}
//     >
//       <span className="text-indigo-500 text-base">{icon}</span>
//       <div>
//         <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400">{label}</p>
//         <p className="text-sm font-semibold text-gray-800 leading-tight mt-0.5">{value}</p>
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────
//    ProjectDetails — main page
// ───────────────────────────────────────────── */
// export default function ProjectDetails() {
//   const projectsData = ProjectsFullData;
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const project = projectsData.find((p) => Number(p.id) === Number(id));

//   if (!project) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-6"
//         style={{ background: "#f6f6fb", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
//         <p className="text-[7rem] font-black text-indigo-100 leading-none select-none">404</p>
//         <p className="text-gray-500 text-lg font-semibold">Project not found</p>
//         <p className="text-gray-400 text-sm">{id ? `No project with id "${id}"` : "No id in URL."}</p>
//         <button
//           onClick={() => navigate(-1)}
//           className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-2"
//         >
//           ← Go Back
//         </button>
//       </div>
//     );
//   }

//   const screenshots = project.screenshots ?? [];

//   return (
//     <div
//       className="min-h-screen"
//       style={{
//         background: "linear-gradient(160deg, #f0f0fa 0%, #f9f9fd 40%, #f0f4ff 100%)",
//         fontFamily: "'Plus Jakarta Sans', sans-serif",
//       }}
//     >
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
//         .scrollbar-none::-webkit-scrollbar { display: none; }
//         .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>

//       {/* ── STICKY NAV ── */}
//       <header
//         className="sticky top-0 z-50 border-b"
//         style={{
//           background: "rgba(246,246,251,0.8)",
//           backdropFilter: "blur(16px)",
//           borderColor: "rgba(99,102,241,0.1)",
//         }}
//       >
//         <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[60px] flex items-center justify-between">
//           <button
//             onClick={() => navigate(-1)}
//             className="group flex items-center gap-2.5 text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors"
//           >
//             <span
//               className="w-8 h-8 flex items-center justify-center rounded-full border transition-all duration-200 text-base group-hover:border-indigo-300 group-hover:bg-indigo-50"
//               style={{ borderColor: "rgba(0,0,0,0.1)" }}
//             >
//               ←
//             </span>
//             <span className="hidden sm:inline tracking-tight">Back</span>
//           </button>

//           <div className="flex items-center gap-2">
//             <span
//               className="text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 rounded-full"
//               style={{ background: "rgba(99,102,241,0.1)", color: "#6366f1" }}
//             >
//               {project.category}
//             </span>
//             <span
//               className="text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 rounded-full"
//               style={{ background: "rgba(16,185,129,0.1)", color: "#059669" }}
//             >
//               ✦ Live
//             </span>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10 space-y-14">

//         {/* ════════════════════════════════════
//             TITLE + CAROUSEL BLOCK
//         ════════════════════════════════════ */}
//         <section>
//           {/* title row */}
//           <div className="mb-8">
//             <div className="flex items-center gap-3 mb-4">
//               <div
//                 className="h-px flex-1 max-w-[40px]"
//                 style={{ background: "linear-gradient(to right, #6366f1, transparent)" }}
//               />
//               <span className="text-[11px] font-black uppercase tracking-[0.22em] text-indigo-500">
//                 {project.category}
//               </span>
//             </div>
//             <h1
//               className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-[1.05] tracking-tight"
//               style={{ fontFamily: "'Syne', sans-serif" }}
//             >
//               {project.name}
//             </h1>
//           </div>

//           {/* FULL-WIDTH COMPOUND CAROUSEL */}
//           <CompoundCarousel images={screenshots} />
//         </section>

//         {/* ════════════════════════════════════
//             PROJECT INFO BELOW CAROUSEL
//         ════════════════════════════════════ */}
//         <section>
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

//             {/* ── Description (wide) ── */}
//             <div className="lg:col-span-2 space-y-6">
//               <div
//                 className="rounded-3xl p-6 sm:p-8"
//                 style={{
//                   background: "rgba(255,255,255,0.75)",
//                   border: "1px solid rgba(99,102,241,0.1)",
//                   backdropFilter: "blur(12px)",
//                 }}
//               >
//                 <p
//                   className="text-[11px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-3"
//                 >
//                   About
//                 </p>
//                 <p className="text-gray-600 text-[15px] leading-relaxed font-light">
//                   {project.description}
//                 </p>
//               </div>
//             </div>

//             {/* ── Info pills (narrow) ── */}
//             <div className="space-y-3">
//               <InfoPill icon="🗂" label="Project" value={project.name} />
//               <InfoPill icon="⬡" label="Category" value={project.category} />
//               <InfoPill
//                 icon="⚡"
//                 label="Features"
//                 value={`${project.features?.length ?? 0} modules`}
//               />
//               <InfoPill icon="✅" label="Status" value="Completed" />
//             </div>
//           </div>
//         </section>

//         {/* ════════════════════════════════════
//             FEATURES
//         ════════════════════════════════════ */}
//         <section>
//           {/* section heading */}
//           <div className="flex items-end justify-between mb-8">
//             <div>
//               <p className="text-[11px] font-black uppercase tracking-[0.22em] text-indigo-400 mb-2">
//                 Capabilities
//               </p>
//               <h2
//                 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight"
//                 style={{ fontFamily: "'Syne', sans-serif" }}
//               >
//                 What's Inside
//               </h2>
//             </div>
//             <span
//               className="text-sm font-bold px-4 py-2 rounded-full hidden sm:inline-flex items-center gap-1.5"
//               style={{ background: "rgba(99,102,241,0.08)", color: "#6366f1" }}
//             >
//               <span
//                 className="w-1.5 h-1.5 rounded-full bg-indigo-500"
//               />
//               {project.features?.length ?? 0} modules
//             </span>
//           </div>

//           {/* divider line */}
//           <div
//             className="w-full h-px mb-8"
//             style={{ background: "linear-gradient(to right, #6366f1, rgba(99,102,241,0.1), transparent)" }}
//           />

//           {project.features && project.features.length > 0 ? (
//             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
//               {project.features.map((feat, i) => (
//                 <FeatureCard
//                   key={i}
//                   number={i + 1}
//                   title={feat.title}
//                   caption={feat.caption}
//                 />
//               ))}
//             </div>
//           ) : (
//             <p className="text-gray-400 text-sm italic">No features listed yet.</p>
//           )}
//         </section>

//       </main>

//       {/* footer spacer */}
//       <div className="h-20" />
//     </div>
//   );
// }





























import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProjectsFullData } from "../constants/Projectsdata";
import HeroCarousel from "../components/common/Carousel";
export default function ProjectDetails() {
  const projectsData = ProjectsFullData;
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projectsData.find((p) => Number(p.id) === Number(id));

  if (!project) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-4 px-6"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <p className="text-[7rem] font-black text-gray-100 leading-none select-none">404</p>
        <p className="text-gray-500 text-lg font-semibold">Project not found</p>
        <p className="text-gray-400 text-sm">
          {id ? `No project with id "${id}"` : "No id in URL."}
        </p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          ← Go Back
        </button>
      </div>
    );
  }

  // ── Build carousel data from screenshots ──
  // Each slide: same category pill + project name as subtitle
  // href only if project.href exists
  let carouselData = (project.screenshots ?? [])
    .filter((src) => typeof src === "string" && src.trim() !== "")
    .map((src) => ({
      image: src,
      title: project.category ?? undefined,
      subtitle: project.name ?? undefined,
    }));

    carouselData.unshift({
      image: project.thumbnailImage,
      title: project.name ?? undefined,
      // subtit le: project.name ?? undefined,
    });

  const features = project.features ?? [];

  // ── Meta row items ──
  const meta = [
    { label: "Year", value: project.year ?? "2025" },
    { label: "Category", value: project.category ?? "—" },
    { label: "Features", value: `${features.length} Modules` },
    { label: "Status", value: project.status ?? "Completed" },
  ];

  return (
    <div
      className="min-h-screen bg-white pt-20"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Inter:wght@300;400;500;600&display=swap');
      `}</style>

      {/* ════════════════════════════════════
          STICKY NAV
      ════════════════════════════════════ */}
      {/* <header
        className="sticky top-0 z-50 bg-white border-b border-gray-100"
        style={{ backdropFilter: "blur(12px)" }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-10 h-[60px] flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2.5 text-sm font-medium text-gray-400 hover:text-gray-900 transition-colors"
          >
            <span className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 group-hover:border-gray-400 transition-colors text-base">
              ←
            </span>
            <span className="hidden sm:inline tracking-tight">Back</span>
          </button>

          <span
            className="text-xs font-medium text-gray-600 border border-gray-300 px-4 py-1.5 rounded-full"
            style={{ letterSpacing: "0.03em" }}
          >
            {project.category}
          </span>
        </div>
      </header> */}

      <main className="max-w-6xl mx-auto px-6 sm:px-10">

        {/* ════════════════════════════════════
            PART 1 — HERO CAROUSEL
        ════════════════════════════════════ */}
        <section className="pt-10 pb-14">
          <HeroCarousel data={carouselData} />
        </section>

        {/* ════════════════════════════════════
            PART 2 — TITLE + META
            Style: reference image 1
        ════════════════════════════════════ */}
        <section className="pb-16 border-b border-gray-100">

          {/* outlined category pill */}
          <div className="mb-6">
            <span
              className="text-xs font-medium text-gray-600 border border-gray-300 px-4 py-1.5 rounded-full"
              style={{ letterSpacing: "0.03em" }}
            >
              {project.category}
            </span>
          </div>

          {/* massive uppercase title */}
          <h1
            className="text-gray-900 leading-none tracking-tighter mb-8"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.8rem, 8vw, 7rem)",
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
            }}
          >
            {project.name}
          </h1>

          {/* description */}
          {project.description && (
            <p
              className="text-gray-500 mb-14 max-w-2xl"
              style={{
                fontSize: "15px",
                lineHeight: "1.75",
                fontWeight: 300,
              }}
            >
              {project.description}
            </p>
          )}

          {/* 4-column meta row — label + indigo value */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-8 gap-x-4">
            {meta.map(({ label, value }) => (
              <div key={label}>
                <p
                  className="text-gray-400 mb-1.5"
                  style={{ fontSize: "13px", fontWeight: 400 }}
                >
                  {label} :
                </p>
                <p
                  className="font-semibold"
                  style={{ fontSize: "15px", color: "#4f46e5" }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ════════════════════════════════════
            PART 3 — FEATURES
            Style: reference image 2
        ════════════════════════════════════ */}
        {features.length > 0 && (
          <section className="pt-4 pb-24">
            {features.map((feat, i) => (
              <div key={i}>
                {/* row */}
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12 items-start py-10"
                >
                  {/* LEFT — number badge + title */}
                  <div className="flex items-center gap-5">
                    {/* filled black circle badge */}
                    <span
                      className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-full bg-gray-900 text-white text-sm font-bold"
                      style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "0.02em" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* title */}
                    <h3
                      className="text-gray-900"
                      style={{
                        fontSize: "clamp(1.1rem, 2.2vw, 1.45rem)",
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                        lineHeight: 1.2,
                      }}
                    >
                      {feat.title}
                    </h3>
                  </div>

                  {/* RIGHT — caption / description */}
                  {feat.caption && (
                    <p
                      className="text-gray-500"
                      style={{
                        fontSize: "14.5px",
                        lineHeight: "1.8",
                        fontWeight: 300,
                      }}
                    >
                      {feat.caption}
                    </p>
                  )}
                </div>

                {/* thin divider — not after last item */}
                {i < features.length - 1 && (
                  <div className="w-full h-px bg-gray-100" />
                )}
              </div>
            ))}
          </section>
        )}

      </main>
    </div>
  );
}