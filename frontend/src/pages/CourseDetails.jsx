// // ── Data ─────────────────────────────────────────────────────────────────────
// //  getCourseBySlug(slug)      → course from CoursesPage COURSES_DATA (passed as prop
// //                               or imported from a shared data file)

// //
// // ── Routing ──────────────────────────────────────────────────────────────────
// //  <Route path="/courses/:slug" element={<CourseDetailPage />} />
// //  useParams() → slug → look up course from COURSES_DATA
// //
// // ── Sub-components (file-scoped) ─────────────────────────────────────────────
// //  CourseHero         → dark hero: title + subtitle + meta badges
// //  HeroImage          → full-width single cover image
// //  AboutSection       → 2-col: about text (sticky) + outcomes list
// //  OutcomeItem        → single outcome row (bold title + body)
// //  CurriculumSection  → accordion list of course modules
// //  ModuleRow          → single expandable module row
// //  RichImage          → full-width image
// //  InstructorSection  → instructor bio + card
// //  EnrollSection      → "Why Enroll?" text block
// //  NotFound           → fallback when slug not matched

// import { useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import { ArrowLeft, Clock, BarChart2, Users, Plus, Minus, CheckCircle } from "lucide-react";

// import { SecHeading } from "../components/UI/Secheading";
// import CTASection from "../components/sections/Cta";
// import useInView from "../hooks/useInView";
// import { COURSES_DATA } from "../constants/courses";
// import { getCourseBodyContent, getCourseOutcomes, getCourseCurriculum } from "../constants/courses";
// import { EnrollmentModal } from "../components/common/EnrollmentModel";



// // Look up a course by URL slug. Returns null if not found.
// function getCourseBySlug(slug) {
//   if (!slug) return null;
//   return COURSES_DATA.find((c) => c.slug === slug) ?? null;
// }


// // CourseHero
// //
// // Dark section — course title + subtitle + meta badges row.
// // Padding-top accounts for fixed navbar.
// // ─────────────────────────────────────────────────────────────────────────────
// const CourseHero = ({ course }) => (
//   <section className="bg-bg-dark pt-36 pb-16 lg:pt-44 lg:pb-20">
//     <div className="max-w-330 mx-auto px-6 lg:px-10">

//       {/* ← Back link */}
//       <Link
//         to="/courses"
//         className="
//           inline-flex items-center gap-2 mb-10
//           text-text-muted text-sm
//           hover:text-text-primary transition-colors duration-200
//           group
//         "
//       >
//         <ArrowLeft
//           size={15}
//           className="transition-transform duration-200 group-hover:-translate-x-1"
//         />
//         All Courses
//       </Link>

//       {/* Title + subtitle — centered */}
//       <div className="flex flex-col items-center text-center gap-6">

//         {/* Category pill */}
//         <span className="
//           px-4 py-1.5 rounded-full border border-border-dark
//           text-text-muted text-xs font-medium tracking-widest uppercase
//         ">
//           {course.category}
//         </span>

//         {/* Course title */}
//         <SecHeading
//           title={
//             // Split into two lines if title is long
//             course.title.split(" ").length > 3
//               ? [
//                 course.title.split(" ").slice(0, Math.ceil(course.title.split(" ").length / 2)).join(" "),
//                 course.title.split(" ").slice(Math.ceil(course.title.split(" ").length / 2)).join(" "),
//               ]
//               : [course.title]
//           }

//         />

//         {/* Subtitle */}
//         <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-xl">
//           {course.description}
//         </p>

//         {/* Meta badges row */}
//         <div className="
//           flex items-center gap-4 flex-wrap justify-center
//           mt-2
//         ">
//           {[
//             { Icon: BarChart2, value: course.level },
//             { Icon: Clock, value: course.duration },
//             { Icon: Users, value: `${course.students} Students` },
//           ].map(({ Icon, value }) => (
//             <span
//               key={value}
//               className="
//                 inline-flex items-center gap-2
//                 px-4 py-2 rounded-full border border-border-dark
//                 text-text-muted text-sm
//               "
//             >
//               <Icon size={13} className="text-text-label" />
//               {value}
//             </span>
//           ))}
//         </div>

//       </div>
//     </div>
//   </section>
// );

// // ─────────────────────────────────────────────────────────────────────────────
// // HeroImage
// //
// // Single full-width course cover image on bg-bg-light.
// // ─────────────────────────────────────────────────────────────────────────────
// const HeroImage = ({ src, alt }) => {
//   const [ref, isInView] = useInView({ threshold: 0.1 });

//   return (
//     <section className="bg-bg-light py-12 lg:py-16">
//       <div className="max-w-330 mx-auto px-6 lg:px-10">
//         <div
//           ref={ref}
//           style={{
//             opacity: isInView ? 1 : 0,
//             transform: isInView ? "translateY(0)" : "translateY(28px)",
//             transition: "opacity 0.65s ease, transform 0.65s cubic-bezier(0.22,1,0.36,1)",
//           }}
//           className="rounded-2xl overflow-hidden w-full aspect-16/7"
//         >
//           <img
//             src={src}
//             alt={alt}
//             className="w-full h-full object-cover"
//             loading="eager"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // OutcomeItem
// //
// // Single "What You'll Learn" row — bold title + body text.
// // Scroll-triggered stagger.
// // ─────────────────────────────────────────────────────────────────────────────
// const OutcomeItem = ({ outcome, animDelay }) => {
//   const [ref, isInView] = useInView({ threshold: 0.1 });

//   return (
//     <div
//       ref={ref}
//       style={{
//         opacity: isInView ? 1 : 0,
//         transform: isInView ? "translateY(0)" : "translateY(20px)",
//         transition: `opacity 0.5s ease ${animDelay}ms, transform 0.5s cubic-bezier(0.22,1,0.36,1) ${animDelay}ms`,
//       }}
//       className="flex gap-3 py-5 border-b border-border-light last:border-b-0"
//     >
//       {/* Check icon */}
//       <CheckCircle
//         size={18}
//         className="text-text-dark shrink-0 mt-0.5"
//       />

//       <div className="flex flex-col gap-1">
//         <p className="text-text-dark font-semibold text-base">
//           {outcome.title}
//         </p>
//         <p className="text-text-muted text-sm leading-relaxed">
//           {outcome.body}
//         </p>
//       </div>
//     </div>
//   );
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // AboutSection
// //
// // Two-column layout — mirrors ServiceDetailPage.AboutSection exactly.
// //   Left  (sticky) → "About This Course" heading + 2 paragraphs
// //   Right          → "What You'll Learn" label + 4 OutcomeItems
// // ─────────────────────────────────────────────────────────────────────────────
// const AboutSection = ({ content, outcomes }) => {
//   const [headingRef, headingInView] = useInView({ threshold: 0.15 });

//   return (
//     <section className="bg-bg-light py-16 lg:py-24">
//       <div className="max-w-330 mx-auto px-6 lg:px-10">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

//           {/* ── Left: About text (sticky on desktop) ── */}
//           <div className="lg:sticky lg:top-28 lg:self-start">
//             <h2
//               ref={headingRef}
//               style={{
//                 opacity: headingInView ? 1 : 0,
//                 transform: headingInView ? "translateY(0)" : "translateY(24px)",
//                 transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
//               }}
//               className="
//                 text-text-dark font-bold
//                 text-3xl md:text-4xl lg:text-5xl
//                 leading-tight tracking-tight mb-8
//               "
//             >
//               {content.aboutHeading}
//             </h2>

//             <p className="text-text-muted text-base leading-relaxed mb-5">
//               {content.aboutParagraph1}
//             </p>
//             <p className="text-text-muted text-base leading-relaxed">
//               {content.aboutParagraph2}
//             </p>
//           </div>

//           {/* ── Right: What You'll Learn ── */}
//           <div>
//             <p className="
//               text-text-label text-xs font-semibold
//               uppercase tracking-widest mb-2
//             ">
//               What You'll Learn
//             </p>

//             <div className="border-t border-border-light">
//               {outcomes.map((outcome, idx) => (
//                 <OutcomeItem
//                   key={outcome.title}
//                   outcome={outcome}
//                   animDelay={idx * 80}
//                 />
//               ))}
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // ModuleRow
// //
// // Single expandable curriculum module row.
// // Same interaction pattern as FAQSection — one open at a time.
// //
// // Props:
// //   module   — { id, number, title, topics[] }
// //   isOpen   — boolean
// //   onToggle — () => void
// // ─────────────────────────────────────────────────────────────────────────────
// const ModuleRow = ({ module, isOpen, onToggle }) => (
//   <div className="border-b border-border-light">

//     {/* ── Module title row (clickable) ── */}
//     <button
//       onClick={onToggle}
//       aria-expanded={isOpen}
//       className="
//         w-full flex items-center justify-between gap-4
//         py-5 text-left cursor-pointer group
//       "
//     >
//       {/* Number + title */}
//       <div className="flex items-center gap-5 min-w-0">
//         <span className="text-sm font-medium shrink-0 text-text-label">
//           {module.number}
//         </span>
//         <span className={`
//           text-base md:text-lg font-semibold truncate
//           transition-colors duration-200
//           ${isOpen ? "text-text-dark" : "text-text-dark"}
//         `}>
//           {module.title}
//         </span>
//       </div>

//       {/* Plus / Minus icon */}
//       <span className="shrink-0 text-text-dark transition-transform duration-200">
//         {isOpen ? <Minus size={18} /> : <Plus size={18} />}
//       </span>
//     </button>

//     {/* ── Topics list — expands smoothly ── */}
//     <div
//       className="overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
//       style={{
//         maxHeight: isOpen ? "400px" : "0px",
//         opacity: isOpen ? 1 : 0,
//       }}
//     >
//       <ul className="pb-5 flex flex-col gap-2.5">
//         {module.topics.map((topic, idx) => (
//           <li
//             key={idx}
//             className="flex items-start gap-3 text-sm text-text-muted"
//           >
//             <span className="w-1 h-1 rounded-full bg-text-label shrink-0 mt-2" />
//             {topic}
//           </li>
//         ))}
//       </ul>
//     </div>

//   </div>
// );

// // ─────────────────────────────────────────────────────────────────────────────
// // CurriculumSection
// //
// // "Course Curriculum" — heading + accordion module list.
// // Layout: heading left (max-w-3xl) | full-width accordion below.
// // One module open at a time (same logic as FAQSection).
// // ─────────────────────────────────────────────────────────────────────────────
// const CurriculumSection = ({ modules }) => {
//   const [openId, setOpenId] = useState(null);

//   const handleToggle = (id) => {
//     setOpenId((prev) => (prev === id ? null : id));
//   };

//   const [ref, isInView] = useInView({ threshold: 0.1 });

//   return (
//     <section className="bg-bg-light pb-16 lg:pb-20">
//       <div className="max-w-330 mx-auto px-6 lg:px-10">

//         {/* Heading */}
//         <div
//           ref={ref}
//           style={{
//             opacity: isInView ? 1 : 0,
//             transform: isInView ? "translateY(0)" : "translateY(24px)",
//             transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
//           }}
//           className="mb-10"
//         >
//           <h3 className="
//             text-text-dark font-bold
//             text-2xl md:text-3xl lg:text-4xl
//             leading-tight tracking-tight
//           ">
//             Course Curriculum
//           </h3>
//           <p className="text-text-muted text-sm mt-3">
//             {modules.length} modules · structured from beginner to professional
//           </p>
//         </div>

//         {/* Accordion — border-t closes the top of the list */}
//         <div className="border-t border-border-light">
//           {modules.map((module) => (
//             <ModuleRow
//               key={module.id}
//               module={module}
//               isOpen={openId === module.id}
//               onToggle={() => handleToggle(module.id)}
//             />
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // RichImage
// //
// // Full-width single image — identical to ServiceDetailPage.RichImage.
// // ─────────────────────────────────────────────────────────────────────────────
// const RichImage = ({ src }) => {
//   const [ref, isInView] = useInView({ threshold: 0.1 });

//   return (
//     <section className="bg-bg-light pb-16 lg:pb-20">
//       <div className="max-w-330 mx-auto px-6 lg:px-10">
//         <div
//           ref={ref}
//           style={{
//             opacity: isInView ? 1 : 0,
//             transform: isInView ? "translateY(0)" : "translateY(28px)",
//             transition: "opacity 0.7s ease, transform 0.7s cubic-bezier(0.22,1,0.36,1)",
//           }}
//           className="rounded-2xl overflow-hidden w-full"
//         >
//           <img
//             src={src}
//             alt="Course in action"
//             className="w-full h-auto object-cover"
//             loading="lazy"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // EnrollSection
// //
// // "Why Enroll?" — heading + 3 paragraphs.
// // Mirrors ServiceDetailPage.WhySection exactly.
// // ─────────────────────────────────────────────────────────────────────────────
// const EnrollSection = ({ content }) => {
//   const [ref, isInView] = useInView({ threshold: 0.15 });

//   return (
//     <section className="bg-bg-light pb-20 lg:pb-28">
//       <div className="max-w-330 mx-auto px-6 lg:px-10">
//         <div
//           ref={ref}
//           style={{
//             opacity: isInView ? 1 : 0,
//             transform: isInView ? "translateY(0)" : "translateY(24px)",
//             transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
//           }}
//           className="max-w-3xl"
//         >
//           <h3 className="
//             text-text-dark font-bold
//             text-2xl md:text-3xl lg:text-4xl
//             leading-tight tracking-tight mb-7
//           ">
//             {content.enrollHeading}
//           </h3>

//           <p className="text-text-muted text-base leading-relaxed mb-5">
//             {content.enrollParagraph1}
//           </p>
//           <p className="text-text-muted text-base leading-relaxed mb-5">
//             {content.enrollParagraph2}
//           </p>
//           <p className="text-text-muted text-base leading-relaxed italic">
//             {content.enrollParagraph3}
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // NotFound
// //
// // Shown when slug doesn't match any course.
// // ─────────────────────────────────────────────────────────────────────────────
// const NotFound = () => (
//   <section className="bg-bg-light min-h-screen flex items-center justify-center">
//     <div className="text-center">
//       <p className="text-text-muted text-lg mb-4">Course not found.</p>
//       <Link
//         to="/courses"
//         className="text-text-dark font-semibold underline hover:text-text-muted transition-colors"
//       >
//         Back to Courses
//       </Link>
//     </div>
//   </section>
// );

// // ─────────────────────────────────────────────────────────────────────────────
// // CourseDetailPage  (default export)
// //
// // Reads :slug from URL → looks up course → renders all sections.
// // If slug is invalid → renders NotFound.
// // ─────────────────────────────────────────────────────────────────────────────
// const CourseDetails = ({ toggleEnrollModal }) => {
//   const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);

//   const { slug } = useParams();
//   const course = getCourseBySlug(slug);
//   const outcomes = getCourseOutcomes();
//   const curriculum = getCourseCurriculum();
//   const body = getCourseBodyContent();

//   // Unknown slug — 404-style fallback
//   if (!course) return <NotFound />;


//   return (
//     <main>



//       {/* 1. Hero — title + subtitle + meta badges */}
//       <CourseHero course={course} />

//       <button className="text-black bg-white p-2 rounded-md hover:text-blue flex items-center transition-colors text-sm animate-fade-in-up"
//         onClick={() => setIsEnrollModalOpen(true)}  >
//         Enroll Now
//       </button>

//       {/* 2. Full-width cover image */}
//       <HeroImage src={course.image} alt={course.title} />

//       {/* 3. About + What You'll Learn (two-column) */}
//       <AboutSection content={body} outcomes={outcomes} />

//       {/* 4. Course Curriculum accordion */}
//       <CurriculumSection modules={curriculum} />

//       {/* 5. Full-width rich image */}
//       <RichImage src={course.image} />

//       {/* 6. Why Enroll section */}
//       <EnrollSection content={body} />

//       {/* 7. CTA */}
//       <CTASection />


//       {/* apply form */}
//       <EnrollmentModal
//         isOpen={isEnrollModalOpen}
//         onClose={() => setIsEnrollModalOpen(false)}
//         course={course?.title}
//       />
//     </main>
//   );
// };

// export default CourseDetails;
























import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, BarChart2, Users, Plus, Minus, CheckCircle, ArrowRight } from "lucide-react";

import { SecHeading } from "../components/UI/Secheading";
import CTASection from "../components/sections/Cta";
import useInView from "../hooks/useInView";
import { coursesAllData as COURSES_DATA } from "../constants/courses";
import { EnrollmentModal } from "../components/common/EnrollmentModel";
import HeroCarousel from "../components/common/Carousel"; // adjust path as needed

function getCourseById(id) {
  if (!id) return null;
  return COURSES_DATA.find((c) => String(c.id) === String(id)) ?? null;
}

// ─────────────────────────────────────────────────────────────────────────────
// CourseHero
// ─────────────────────────────────────────────────────────────────────────────
const CourseHero = ({ course, onEnroll }) => (
  <section className="bg-bg-dark pt-36 pb-16 lg:pt-44 lg:pb-20">
    <div className="max-w-330 mx-auto px-6 lg:px-10">

      <Link
        to="/courses"
        className="inline-flex items-center p-2 gap-2 mb-10 text-text-muted text-sm rounded-lg transition-colors duration-200 group group-hover:translate-x-1"
      >
        <ArrowLeft size={16} className="transition-transform duration-200 text-text-muted group-hover:-translate-x-1 group-hover:text-text-dark" />
        All Courses
      </Link>

      <div className="flex flex-col items-center text-center gap-6">

        {/* Category pill */}
        <span className="px-4 py-1.5 rounded-full border border-border-dark text-text-muted text-xs font-medium tracking-widest uppercase">
          {course.category}
        </span>

        {/* Title */}
        <SecHeading
          title={
            course.title.split(" ").length > 3
              ? [
                course.title.split(" ").slice(0, Math.ceil(course.title.split(" ").length / 2)).join(" "),
                course.title.split(" ").slice(Math.ceil(course.title.split(" ").length / 2)).join(" "),
              ]
              : [course.title]
          }
        />

        {/* Subtitle */}
        {course.subtitle && (
          <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-xl font-light">
            {course.subtitle}
          </p>
        )}

        {/* Description */}
        {course.description && (
          <p className="text-text-muted text-sm md:text-base leading-relaxed max-w-2xl opacity-75">
            {course.description}
          </p>
        )}

        {/* Meta badges */}
        <div className="flex items-center gap-4 flex-wrap justify-center mt-2">
          {[
            { Icon: BarChart2, value: course.level },
            { Icon: Clock, value: course.duration },
            { Icon: Users, value: `${course.students} Students` },
          ].map(({ Icon, value }) => (
            <span
              key={value}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-dark text-text-muted text-sm"
            >
              <Icon size={13} className="text-text-label" />
              {value}
            </span>
          ))}
        </div>

        <button
          onClick={onEnroll}
          className="mt-4 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-secondary text-text-dark text-sm font-semibold tracking-wide transition-all duration-300 hover:brightness-110 hover:scale-[1.03] group"
        >
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-text-dark transition-all duration-300 group-hover:rotate-45">
            <ArrowRight size={11} className="text-secondary" />
          </span>
          Enroll Now
        </button>

      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// CarouselSection  — wraps HeroCarousel with course images
// ─────────────────────────────────────────────────────────────────────────────
const CarouselSection = ({ course }) => {
  // Build carousel data: one slide per image in course.images[]
  // title  = category pill, subtitle = course title, href = undefined (no external link)
  const carouselData = (course.images ?? [])
    .filter((src) => typeof src === "string" && src.trim() !== "")
    .map((src) => ({
      image: src,
      title: course.category ?? undefined,
      subtitle: course.title ?? undefined,
      href: undefined,
    }));

  // If no images at all, fall back to thumbnail as single slide
  if (carouselData.length === 0 && course.thumbnail) {
    carouselData.push({
      image: course.thumbnail,
      title: course.category ?? undefined,
      subtitle: course.title ?? undefined,
      href: undefined,
    });
  }

  if (carouselData.length === 0) return null;

  return (
    <section className="bg-bg-light py-12 lg:py-16">
      <div className="max-w-330 mx-auto px-6 lg:px-10">
        <HeroCarousel data={carouselData} />
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// OutcomeItem
// ─────────────────────────────────────────────────────────────────────────────
const OutcomeItem = ({ outcome, animDelay }) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.5s ease ${animDelay}ms, transform 0.5s cubic-bezier(0.22,1,0.36,1) ${animDelay}ms`,
      }}
      className="flex gap-3 py-5 border-b border-border-light last:border-b-0"
    >
      <CheckCircle size={18} className="text-text-dark shrink-0 mt-0.5" />
      <div className="flex flex-col gap-1">
        <p className="text-text-dark font-semibold text-base">{outcome.title}</p>
        <p className="text-text-muted text-sm leading-relaxed">{outcome.caption}</p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// AboutSection  — about (left sticky) + whatYouLearn outcomes (right)
// ─────────────────────────────────────────────────────────────────────────────
const AboutSection = ({ course }) => {
  const [headingRef, headingInView] = useInView({ threshold: 0.15 });

  return (
    <section className="bg-bg-light py-16 lg:py-24">
      <div className="max-w-330 mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left — sticky about text */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2
              ref={headingRef}
              style={{
                opacity: headingInView ? 1 : 0,
                transform: headingInView ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
              }}
              className="text-text-dark font-bold text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mb-8"
            >
              About This Course
            </h2>

            <p className="text-text-muted text-base leading-relaxed">
              {course.about}
            </p>
          </div>

          {/* Right — What You'll Learn */}
          <div>
            <p className="text-text-label text-xs font-semibold uppercase tracking-widest mb-2">
              What You'll Learn
            </p>
            <div className="border-t border-border-light">
              {(course.whatYouLearn ?? []).map((item, idx) => (
                <OutcomeItem
                  key={item.title}
                  outcome={item}
                  animDelay={idx * 80}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ModuleRow
// ─────────────────────────────────────────────────────────────────────────────
const ModuleRow = ({ module, index, isOpen, onToggle }) => (
  <div className="border-b border-border-light">

    <button
      onClick={onToggle}
      aria-expanded={isOpen}
      className="w-full flex items-center justify-between gap-4 py-5 text-left cursor-pointer group"
    >
      <div className="flex items-center gap-5 min-w-0">
        <span className="text-sm font-medium shrink-0 text-text-label">
          ({String(index + 1).padStart(2, "0")})
        </span>
        <span className="text-base md:text-lg font-semibold truncate text-text-dark transition-colors duration-200">
          {module.title}
        </span>
      </div>
      <span className="shrink-0 text-text-dark transition-transform duration-200">
        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
      </span>
    </button>

    <div
      className="overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ maxHeight: isOpen ? "400px" : "0px", opacity: isOpen ? 1 : 0 }}
    >
      <ul className="pb-5 flex flex-col gap-2.5">
        {(module.tags ?? []).map((tag, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-text-muted">
            <span className="w-1 h-1 rounded-full bg-text-label shrink-0 mt-2" />
            {tag}
          </li>
        ))}
      </ul>
    </div>

  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// CurriculumSection
// ─────────────────────────────────────────────────────────────────────────────
const CurriculumSection = ({ curriculum }) => {
  const [openIdx, setOpenIdx] = useState(null);
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section className="bg-bg-light pb-16 lg:pb-20">
      <div className="max-w-330 mx-auto px-6 lg:px-10">

        <div
          ref={ref}
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
          }}
          className="mb-10"
        >
          <h3 className="text-text-dark font-bold text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight">
            Course Curriculum
          </h3>
          <p className="text-text-muted text-sm mt-3">
            {curriculum.length} modules · structured from beginner to professional
          </p>
        </div>

        <div className="border-t border-border-light">
          {curriculum.map((module, idx) => (
            <ModuleRow
              key={idx}
              module={module}
              index={idx}
              isOpen={openIdx === idx}
              onToggle={() => setOpenIdx((prev) => (prev === idx ? null : idx))}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// RichImage  — second full-width image (uses images[1] if available)
// ─────────────────────────────────────────────────────────────────────────────
const RichImage = ({ course }) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  // Pick second image if available, otherwise thumbnail
  const src =
    (course.images ?? []).filter((s) => typeof s === "string" && s.trim() !== "")[1]
    ?? course.thumbnail;

  if (!src) return null;

  return (
    <section className="bg-bg-light pb-16 lg:pb-20">
      <div className="max-w-330 mx-auto px-6 lg:px-10">
        <div
          ref={ref}
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.7s ease, transform 0.7s cubic-bezier(0.22,1,0.36,1)",
          }}
          className="rounded-2xl overflow-hidden w-full"
        >
          <img
            src={src}
            alt="Course in action"
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// EnrollSection  — Why Enroll paragraph from course.whyEnroll
// ─────────────────────────────────────────────────────────────────────────────
const EnrollSection = ({ course }) => {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  if (!course.whyEnroll) return null;

  return (
    <section className="bg-bg-light pb-20 lg:pb-28">
      <div className="max-w-330 mx-auto px-6 lg:px-10">
        <div
          ref={ref}
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
          }}
          className="max-w-3xl"
        >
          <h3 className="text-text-dark font-bold text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight mb-7">
            Why Enroll in This Course?
          </h3>
          <p className="text-text-muted text-base leading-relaxed">
            {course.whyEnroll}
          </p>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// NotFound
// ─────────────────────────────────────────────────────────────────────────────
const NotFound = () => (
  <section className="bg-bg-light min-h-screen flex items-center justify-center">
    <div className="text-center">
      <p className="text-text-muted text-lg mb-4">Course not found.</p>
      <Link
        to="/courses"
        className="text-text-dark font-semibold underline hover:text-text-muted transition-colors"
      >
        Back to Courses
      </Link>
    </div>
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// CourseDetails  (default export)
// ─────────────────────────────────────────────────────────────────────────────
const CourseDetails = () => {
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);

  const { id } = useParams();
  const course = getCourseById(id);

  if (!course) return <NotFound />;

  return (
    <main>

      {/* 1. Hero — dark section with title, subtitle, meta, enroll button */}
      <CourseHero
        course={course}
        onEnroll={() => setIsEnrollModalOpen(true)}
      />

      {/* 2. Carousel — all course.images passed to HeroCarousel */}
      <CarouselSection course={course} />

      {/* 3. About + What You'll Learn */}
      <AboutSection course={course} />

      {/* 4. Curriculum accordion — course.curriculum[].title + .tags[] */}
      <CurriculumSection curriculum={course.curriculum ?? []} />

      {/* 5. Rich image — picks images[1] or thumbnail
      <RichImage course={course} /> */}

      {/* 6. Why Enroll */}
      <EnrollSection course={course} />

      {/* 7. CTA */}
      <CTASection />

      {/* Enrollment modal */}
      <EnrollmentModal
        isOpen={isEnrollModalOpen}
        onClose={() => setIsEnrollModalOpen(false)}
        course={course.title}
      />

    </main>
  );
};

export default CourseDetails;