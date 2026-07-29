import { useEffect, useState } from "react";
import { ArrowRight, Clock, BarChart2, Users, CalendarDays } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { ArrowBtn } from "../components/UI/ArrowBtn";
import { SecHeading } from "../components/UI/Secheading";
import CTASection from "../components/sections/Cta";
import useInView from "../hooks/useInView";
import api from "../services/api";
import SEO from '../services/SEO'

// ─────────────────────────────────────────────────────────────────────────────
// STATS
// ─────────────────────────────────────────────────────────────────────────────
const STATS = [
  { value: "10+", label: "Courses Available" },
  { value: "849+", label: "Students Enrolled" },
  { value: "100%", label: "Hands-on Training" },
];

// ─────────────────────────────────────────────────────────────────────────────
// StatItem
// ─────────────────────────────────────────────────────────────────────────────
const StatItem = ({ value, label }) => (
  <div className="flex flex-col gap-1">
    <span className="text-text-dark font-bold text-3xl md:text-4xl tracking-tight">
      {value}
    </span>
    <span className="text-text-muted text-sm">{label}</span>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// CoursesHero
// ─────────────────────────────────────────────────────────────────────────────
const CoursesHero = () => (
  <section className="bg-bg-dark pt-36 pb-16 lg:pt-44 lg:pb-20">
    <div className="max-w-330 mx-auto px-6 lg:px-10">

      {/* Section label */}
      <div className="flex justify-center mb-8">
        <ArrowBtn
          label="Our Courses"
          iconBg="bg-black"
          iconColor="text-white"
          textColor="text-black"
          padding="px-2 py-2"
          hoverBtnBg="hover:bg-white"
          hoverIconBg="group-hover:bg-black"
          hoverTextColor="group-hover:text-black"
        />
      </div>

      {/* Heading + subtitle */}
      <div className="flex flex-col items-center text-center gap-5 mb-14">
        <SecHeading
          title="Learn Skills That"
          subtitle="Build Real Careers"
          text="font-semibold"
          subText="font-semibold"
        />

        <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-xl">
          Hands-on, instructor-led courses designed for the real world.
          From design to development — everything you need, right from Bannu.
        </p>

      </div>

      {/* Stats row */}
      <div className="flex items-center justify-center gap-0 divide-x divide-border-dark">
        {STATS.map((stat) => (
          <div key={stat.label} className="px-8 md:px-14 first:pl-0 last:pr-0 text-center">
            <StatItem value={stat.value} label={stat.label} />
          </div>
        ))}
      </div>

    </div>
  </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// CourseCard
//
// Whole card navigates to the course detail page.
// The "Available Classes" button is a separate, stopPropagation'd action that
// navigates to /classes?courseId=<id>&courseTitle=<title>, so AllClasses can
// filter down to just this course's classes.
// ─────────────────────────────────────────────────────────────────────────────
const CourseCard = ({ course, animDelay }) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/courses/${course.slug}`);
  };

  const handleClassesClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(
      `/classes?courseId=${course._id}&courseTitle=${encodeURIComponent(course.title)}`
    );
  };

  return (
    <div
      ref={ref}
      onClick={handleCardClick}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.6s ease ${animDelay}ms, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${animDelay}ms`,
        fontFamily: "'DM Sans', sans-serif",
      }}
      className="flex flex-col border border-gray-200 shadow-md hover:shadow-lg transition-all duration-300 rounded-2xl overflow-hidden group cursor-pointer"
    >
      {/* Image area */}
      <div className="relative overflow-hidden aspect-16/10 shrink-0">
        <img
          src={course.thumbnail?.url}
          alt={course.title}
          className="w-full h-full object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-50 transition-opacity duration-400" />
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <h3
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "1.2rem",
            fontWeight: 400,
            lineHeight: 1.28,
            letterSpacing: "-0.01em",
            color: "inherit",
          }}
        >
          {course.title}
        </h3>

        <p
          className="text-text-muted flex-1"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13.5px",
            fontWeight: 300,
            lineHeight: 1.72,
            letterSpacing: "0.008em",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {course.description}
        </p>

        {/* Available Classes button */}
        <button
          onClick={handleClassesClick}
          className="
            mt-1 inline-flex w-fit items-center gap-2 rounded-full
            border border-gray-200 bg-gray-50 px-3.5 py-2
            text-xs font-medium text-gray-600
            transition-all duration-300 ease-out
            hover:border-gray-900 hover:bg-gray-900 hover:text-white
          "
        >
          <CalendarDays size={13} />
          Available Classes
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// EmptyState
// ─────────────────────────────────────────────────────────────────────────────
const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-24 text-center">
    <p className="text-text-primary font-semibold text-xl mb-2">
      No courses available yet.
    </p>
    <p className="text-text-muted text-sm">
      New courses are being added regularly. Check back soon.
    </p>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// CoursesPage (default export)
// ─────────────────────────────────────────────────────────────────────────────
const CoursesPage = () => {

  const [coursesData, setCoursesData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all courses - NO FILTER
  useEffect(() => {
    async function getAllCourses() {
      try {
        setLoading(true);
        const response = await api.get("/getCourses");
        console.log("COURSES DATA", response.data.data);
        setCoursesData(response.data.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    getAllCourses();
  }, []);

  // Courses data for schema
  const coursesSchemaData = coursesData.map((course) => ({
    name: course.title,
    description: course.description,
    slug: course.slug,
    url: `https://www.ssibannu.com/courses/${course.slug}`
  }));

  return (
    <>
      {/* SEO Component */}
      <SEO
        title="IT Courses in Bannu | Web Development, Design & More - SSI Bannu"
        description="Explore professional IT courses at SSI Bannu Academy. Learn web development, UI/UX design, cyber security, mobile apps, and freelancing skills in Bannu. Enroll now!"
        keywords="IT courses Bannu, web development course Bannu, software training Bannu, cyber security course Bannu, UI/UX design course Bannu, mobile app development Bannu, freelancing course Bannu, best IT institute Bannu, computer courses Bannu, learn coding Bannu, IT training Bannu"
        url="https://www.ssibannu.com/courses"
        image="https://res.cloudinary.com/dzo12ba3f/image/upload/v1777612042/ssiLogo_xzv8qq.png"
        imageWidth="1200"
        imageHeight="630"
        siteName="SSI Bannu"
        locale="en_US"
        author="SSI Bannu"
        city="Bannu"
        region="PK-KP"
        twitterCard="summary_large_image"
        isLocalBusiness={true}
        isCourseList={true}
        courses={coursesSchemaData}
        isBreadcrumb={true}
        breadcrumbItems={[
          { name: "Home", url: "https://www.ssibannu.com/" },
          { name: "Courses", url: "https://www.ssibannu.com/courses" }
        ]}
      />

      <main>
        {/* 1. Hero */}
        <CoursesHero />

        {/* 2. Courses Grid - NO FILTER BAR */}
        <section className="bg-bg-dark py-14 lg:py-20">
          <div className="max-w-330 mx-auto px-6 lg:px-10">

            {/* Loading State */}
            {loading && (
              <div className="flex justify-center items-center py-20">
                <div className="w-10 h-10 rounded-full border-2 border-border-light border-t-text-dark animate-spin" />
              </div>
            )}

            {/* Courses grid - ALL courses shown together */}
            {!loading && coursesData?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {coursesData.map((course, idx) => (
                  <CourseCard
                    key={course._id}
                    course={course}
                    animDelay={(idx % 3) * 80}
                  />
                ))}
              </div>
            ) : (
              !loading && <EmptyState />
            )}

          </div>
        </section>

        {/* 3. CTA */}
        <CTASection />

      </main>
    </>
  );
};

export default CoursesPage;