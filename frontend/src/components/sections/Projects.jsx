import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ArrowBtn } from "../UI/ArrowBtn";
import { SecHeading } from "../UI/Secheading";
import useInView from "../../hooks/useInView";
import ScrollReveal from "../../hooks/ScrollReveal";
// import { ClientLogos } from "../../constants/Clients.js";
import { FaReact } from "react-icons/fa6";
import { FaCss } from "react-icons/fa6";
import { BsFiletypeHtml } from "react-icons/bs";
import { IoLogoJavascript } from "react-icons/io5";
import { UseInViewWrapper } from "../UI/UseInViewWrapper";
import Marquee from "../UI/Marquee";
import { PROJECTS } from "../../constants/Projectsdata";
import { IkArrowButton } from "../UI/IkArrowButton";



export const logos = [<FaReact />, <FaCss />, <BsFiletypeHtml />, <IoLogoJavascript />]


// ─── Projects Data ────────────────────────────────────────────────────────────
// Exact names, images and hrefs from Kenzo website



const OFFSET_CLASS = {
  up: "lg:-translate-y-10", // card 2 row 1 — shifts 40px up on desktop
  down: "lg:translate-y-10",  // card 2 row 3 — shifts 40px down on desktop
}

// ─── ProjectCard ──────────────────────────────────────────────────────────────
// Single project card with hover overlay + scroll fade-in.
const ProjectCard = ({ project, animDelay }) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (

    <div className={`transition-transform duration-300 ${project.offset ? OFFSET_CLASS[project.offset] : ""}`}>
      <Link
        to={project.href}
        className="block relative overflow-hidden rounded-lg group aspect-4/3"
      >
        {/* ── Project image ──
            grayscale by default → full color on hover.
            Also scales slightly on hover.
        */}
        <img
          src={project.image}
          alt={project.name}
          className="
            w-full h-full object-cover
            grayscale group-hover:grayscale-0 group-hover:rounded-3xl
            transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]
          "
          loading="lazy"
        />


        {/* ── "View CaseStudy" button ──
            Slides up + fades in on hover.
        */}
        <div
          className="
            absolute inset-0 flex items-center justify-center
            opacity-0 group-hover:opacity-100
            translate-y-2 group-hover:translate-y-0
            transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]
          "
        >
          <ArrowBtn
            label="View CaseStudy"
            onClick={() => { }}
            btnBg="bg-bg-card"
            iconBg="bg-bg-card"
            border="border-border-light"
            iconColor="text-text-primary"
            padding="px-2.5 py-2.5"
            textColor="text-text-primary"
            hoverBtnBg="hover:bg-bg-card"
            hoverIconBg="group-hover:bg-bg-main"
            hoverIconColor="group-hover:text-text-dark"
            hoverTextColor="group-hover:text-text-primary"
          />
          {/* <IkArrowButton
            label="View CaseStudy"
            color="white"
          /> */}

        </div>
      </Link>
    </div>
  );
};

// ─── ProjectsSection ─────────────────────────────────────────────────────────
const ProjectsSection = () => (
  <section className="bg-bg-card py-20 lg:py-28">
    <div className="max-w-[1320px] mx-auto px-6 lg:px-10">


      <div className="mx-auto grid justify-center items-center">
        <h3 className="text-text-primary font-semibold text-center text-2xl my-6">Worked With</h3>

        <div className="mb-20">
          {/* Marquee animation */}
          <Marquee
            axis="x"
            speed={5}
            gap="3rem"
            items={logos}
            pauseOnHover={false}
            className="text-text-muted text-5xl mx-4"

          />
        </div>
      </div>


      <div className="flex flex-col items-center gap-4 text-center mb-10">
        {/* SectionBtn — light variant (light bg section) */}
        <UseInViewWrapper delay={700}>
          <ArrowBtn
            label="Our Projects"
            iconBg="bg-secondary"
            iconColor="text-text-dark"
            textColor="text-text-primary"
            padding="px-2 py-2"
            hoverTextColor="text-text-primary"
            hoverIconColor="group-hover:text-text-dark"
          />
        </UseInViewWrapper>

        {/* ── Section heading ── */}
        <UseInViewWrapper delay={900}>
          <div className="mb-4">
            <SecHeading
              title="Our works across industries"
              text="text-text-primary"
            />
          </div>


          {/* Subtitle — right side on desktop */}
          <p className="text-text-muted md:max-w-xl font-medium text-xl leading-relaxed">
            Check out our awesome projects that are sure to grab attention on Instagram!
          </p>
        </UseInViewWrapper>
      </div>

      {/*
        ── Projects grid ───────────────────────────────────────────────────
        1 col mobile → 2 col tablet → 3 col desktop
        gap-5 matches Kenzo's card spacing
      */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((project, idx) => (
          <ScrollReveal key={idx}>
            <ProjectCard
              key={project.id}
              project={project}
              // Stagger across all 9 cards: 80ms each
              // Capped at 3 per row so only the visible first row staggers
              animDelay={(idx % 3) * 80}
            />
          </ScrollReveal>
        ))}
      </div>

    </div>
  </section>
);

export default ProjectsSection;
