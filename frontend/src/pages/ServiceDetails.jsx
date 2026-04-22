// ── Page Sections (top → bottom) ─────────────────────────────────────────────
//
//  1. DetailHero          (bg-bg-dark)
//     Large service title + subtitle
//
//  2. HeroImages          (bg-bg-light)
//     Two images displayed side by side — full container width
//
//  3. AboutSection        (bg-bg-light)
//     Two-column split:
//       Left  (sticky) → "About This Service?" heading + 2 paragraphs
//       Right          → Benefits list (4 items: bold title + body)
//
//  4. TuningSection       (bg-bg-light)
//     "Tuning in to what really matters?" heading + 2 paragraphs
//
//  5. RichImage           (bg-bg-light)
//     Full-width single image
//
//  6. WhySection          (bg-bg-light)
//     "why you should take the service" heading + 3 paragraphs
//
//  7. CTASection          (already built — imported)
//
// ── Data (from ServicePageData.js) ───────────────────────────────────────────
//  getServiceBySlug(slug)   → service title, subtitle, heroImages, richImage
//  getServiceBenefits()     → 4 benefit items
//  getServiceBodyContent()  → all headings + paragraphs
//
// ── Routing ──────────────────────────────────────────────────────────────────
//  <Route path="/services/:slug" element={<ServiceDetailPage />} />
//  useParams() → slug → getServiceBySlug(slug)
//
// ── Sub-components (file-scoped) ─────────────────────────────────────────────
//  DetailHero     → hero with title + subtitle
//  HeroImages     → two side-by-side images
//  AboutSection   → 2-col split: about text + benefits
//  BenefitItem    → single benefit row (title + body)
//  TuningSection  → full-width text block
//  RichImage      → full-width image
//  WhySection     → full-width text block
import React, { memo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SecHeading } from "../components/UI/Secheading.jsx";
import CTASection from "../components/sections/Cta.jsx";
import useInView from "../hooks/useInView";

import {
    getServiceById,
    getServiceBenefits,
    getServiceBodyContent,
} from "../constants/servicesPageData.js";

// ─────────────────────────────────────────────────────────────────────────────
// DetailHero
//
// Dark section at the top — title + subtitle.
// Padding-top accounts for fixed navbar height.
// ─────────────────────────────────────────────────────────────────────────────
const DetailHero = ({ title, subtitle }) => (
    <section className="bg-bg-light pt-36 pb-16 lg:pt-44 lg:pb-20">
        <div className="max-w-330 mx-auto px-2">

            {/* Title + subtitle stacked, centered */}
            <div className="grid md:grid-cols-2 items-center lg:ml-10 gap-6">
                <SecHeading
                    title={title.split(" ").length > 3
                        // If title is long, split into two lines at midpoint
                        ? [
                            title.split(" ").slice(0, Math.ceil(title.split(" ").length / 2)).join(" "),
                            title.split(" ").slice(Math.ceil(title.split(" ").length / 2)).join(" "),
                        ]
                        : [title]
                    }
                    text="lg:text-5xl font-extrabold"
                />

                <p className="text-text-muted text-base md:text-lg leading-tight max-w-lg">
                    {subtitle}
                </p>
            </div>

        </div>
    </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// HeroImages
//
// Two images displayed side by side directly below the hero.
// Full container width, equal columns, rounded corners.
// Scroll-triggered fade in.
// ─────────────────────────────────────────────────────────────────────────────
const HeroImages = ({ images }) => {
    const [ref, isInView] = useInView({ threshold: 0.1 });

    return (
        <section className="py-12 lg:py-16">
            <div className="max-w-330 mx-auto px-2">
                <div
                    ref={ref}
                    style={{
                        opacity: isInView ? 1 : 0,
                        transform: isInView ? "translateY(0)" : "translateY(28px)",
                        transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
                    }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                >
                    {images.map((src, idx) => (
                        <div
                            key={idx}
                            className="rounded overflow-hidden aspect-4/3"
                        >
                            <img
                                src={src}
                                alt={`Service image ${idx + 1}`}
                                className="w-full h-full object-cover"
                                loading={idx === 0 ? "eager" : "lazy"}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// BenefitItem
//
// Single benefit row — bold title + body text.
// Scroll-triggered stagger on each item.
//
// Props:
//   benefit    — { title, body }
//   animDelay  — stagger delay in ms
// ─────────────────────────────────────────────────────────────────────────────
const BenefitItem = ({ benefit, animDelay }) => {
    const [ref, isInView] = useInView({ threshold: 0.1 });

    return (
        <div
            ref={ref}
            style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.5s ease ${animDelay}ms, transform 0.5s cubic-bezier(0.22,1,0.36,1) ${animDelay}ms`,
            }}
            className="flex flex-col gap-1.5 py-5"
        >
            <p className="text-text-dark font-semibold text-lg leading-tight tracking-tight">
                {benefit.title}
            </p>
            <p className="text-text-muted leading-relaxed font-thin">
                {benefit.body}
            </p>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// AboutSection
//
// Two-column layout:
//   Left  (sticky on desktop): "About This Service?" + 2 paragraphs
//   Right:                      Benefits list (4 items)
//
// Mobile: single column, about text stacks above benefits.
// ─────────────────────────────────────────────────────────────────────────────
const AboutSection = ({ content, benefits }) => {
    const [headingRef, headingInView] = useInView({ threshold: 0.15 });

    return (
        <section className="py-16 lg:py-24">
            <div className="max-w-330 mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 gap-12 lg:gap-20">

                    {/* ── Left: About text (sticky on desktop) ── */}
                    <div className="lg:self-start">

                        {/* Section heading */}
                        <SecHeading
                            title={content.aboutHeading} />

                        {/* Paragraph 1 */}
                        <p className="text-text-muted text-base leading-relaxed mt-5">
                            {content.aboutParagraph1}
                        </p>

                        {/* Paragraph 2 */}
                        <p className="text-text-muted text-base leading-relaxed">
                            {content.aboutParagraph2}
                        </p>

                    </div>

                    {/* ── Right: Benefits list ── */}
                    <div>

                        {/* "Benefits" label */}
                        <p className="
              text-text-dark text-lg  md:text-3xl font-semibold
              uppercase tracking-widest mb-2
            ">
                            Benefits
                        </p>

                        {/* Border-t closes the top of the list */}
                        <div className="">
                            {benefits.map((benefit, idx) => (
                                <BenefitItem
                                    key={benefit.title}
                                    benefit={benefit}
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
// TuningSection
//
// Full-width text block — heading + 2 paragraphs.
// Simple scroll-triggered fade.
// ─────────────────────────────────────────────────────────────────────────────
const TuningSection = ({ content }) => {
    const [ref, isInView] = useInView({ threshold: 0.15 });

    return (
        <section className=" pb-16 lg:pb-20">
            <div className="max-w-330 mx-auto px-4">
                <div
                    ref={ref}
                    style={{
                        opacity: isInView ? 1 : 0,
                        transform: isInView ? "translateY(0)" : "translateY(24px)",
                        transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
                    }}
                    className="max-w-3xl"
                >

                    {/* Heading */}
                    <h3 className="
            text-text-dark font-bold
            text-2xl md:text-3xl lg:text-4xl
            leading-tight tracking-tight mb-7
          ">
                        {content.tuningHeading}
                    </h3>

                    {/* Paragraphs */}
                    <p className="text-text-muted text-base leading-tighter tracking-tight mb-5">
                        {content.tuningParagraph1}
                    </p>
                    <p className="text-text-muted text-base leading-tighter tracking-tight">
                        {content.tuningParagraph2}
                    </p>

                </div>
            </div>
        </section>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// RichImage
//
// Full-width single image between tuning and why sections.
// Scroll-triggered reveal.
// ─────────────────────────────────────────────────────────────────────────────
const RichImage = ({ src }) => {
    const [ref, isInView] = useInView({ threshold: 0.1 });

    return (
        <section className="pb-16 lg:pb-20">
            <div className="max-w-330 mx-auto px-6 lg:px-10">
                <div
                    ref={ref}
                    style={{
                        opacity: isInView ? 1 : 0,
                        transform: isInView ? "translateY(0)" : "translateY(28px)",
                        transition: "opacity 0.7s ease, transform 0.7s cubic-bezier(0.22,1,0.36,1)",
                    }}
                    className="rounded-xl overflow-hidden w-full"
                >
                    <img
                        src={src}
                        alt="Service detail"
                        className="w-full h-auto object-cover"
                        loading="lazy"
                    />
                </div>
            </div>
        </section>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// WhySection
//
// "why you should take the service" — heading + 3 paragraphs.
// Last content block before the CTA.
// ─────────────────────────────────────────────────────────────────────────────
const WhySection = ({ content }) => {
    const [ref, isInView] = useInView({ threshold: 0.15 });

    return (
        <section className="pb-20 lg:pb-28">
            <div className="max-w-330 mx-auto px-6 lg:px-8">
                <div
                    ref={ref}
                    style={{
                        opacity: isInView ? 1 : 0,
                        transform: isInView ? "translateY(0)" : "translateY(24px)",
                        transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)",
                    }}
                    className="max-w-full"
                >

                    {/* Heading */}
                    <h3 className="
            text-text-dark font-medium
            text-2xl md:text-3xl lg:text-4xl
            leading-tight tracking-tight mb-7
          ">
                        {content.whyHeading}
                    </h3>

                    {/* Paragraphs */}
                    <p className="text-text-muted text-base leading-tighter mb-5">
                        {content.whyParagraph1}
                    </p>
                    <p className="text-text-muted text-base leading-tighter mb-5">
                        {content.whyParagraph2}
                    </p>
                    <p className="text-text-muted text-base leading-tighter">
                        {content.whyParagraph3}
                    </p>

                </div>
            </div>
        </section>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// NotFound (inline fallback)
//
// Shown when slug doesn't match any service in the data.
// ─────────────────────────────────────────────────────────────────────────────
const NotFound = () => (
    <section className="bg-bg-light min-h-screen flex items-center justify-center">
        <div className="text-center">
            <p className="text-text-muted text-lg mb-4">Service not found.</p>
            <Link
                to="/services"
                className="text-text-dark font-semibold underline hover:text-text-muted transition-colors"
            >
                Back to Services
            </Link>
        </div>
    </section>
);

// ─────────────────────────────────────────────────────────────────────────────
// ServiceDetailPage  (default export)
//
// Reads :slug from URL → looks up service → renders all sections.
// If slug is invalid → renders NotFound.
// ─────────────────────────────────────────────────────────────────────────────
const ServiceDetails = () => {
    const { id } = useParams();
    const service = getServiceById(id);
    const benefits = getServiceBenefits();
    const body = getServiceBodyContent();

    console.log("The console from service detials, ", service)
    // Unknown id — 404-style fallback
    if (!service) return <NotFound />;

    return (
        <main>

            {/* 1. Hero — title + subtitle */}
            <DetailHero
                title={service.title}
                subtitle={service.subtitle}
            />

            {/* 2. Two hero images */}
            <HeroImages images={service.heroImages} />

            {/* 3. About + Benefits (two-column) */}
            <AboutSection content={body} benefits={benefits} />

            {/* 4. Tuning in section */}
            <TuningSection content={body} />

            {/* 5. Full-width rich image */}
            <RichImage src={service.richImage} />

            {/* 6. Why you should section */}
            <WhySection content={body} />

            {/* 7. CTA */}
            <CTASection />

        </main>
    );
};

export default React.memo(ServiceDetails);