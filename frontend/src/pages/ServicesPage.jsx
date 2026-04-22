// pages/ServicesPage.jsx
//
// Kenzo /services listing page — exact clone.
//
// ── Page Sections (top → bottom) ─────────────────────────────────────────────
//
//  1. ServicesHero
//     bg-bg-dark
//     Large heading "all Our services" + subtitle
//
//  2. ServiceCategoriesList
//     bg-bg-dark
//     Renders one ServiceCategoryBlock per category from data.
//     Each block:
//       Left (60%)  → Category title + 4 SubServiceRow items
//       Right (40%) → 2 images side by side
//     Separated by border-t between blocks.
//
//  3. CTASection   (imported — already built)
//
// ── Sub-components (file-scoped, only used here) ──────────────────────────────
//  ServicesHero         → hero section
//  ServiceCategoryBlock → one category (title + rows + images)
//  SubServiceRow        → single hoverable link row inside a category
//
// ── Data ──────────────────────────────────────────────────────────────────────
//  getServicesPageHeader()  → { heading, subtitle }
//  getServiceCategories()   → array of category objects with subServices[]
//
// ── Animations ────────────────────────────────────────────────────────────────
//  Sub-service row:
//    • White fill layer slides UP from bottom on hover (overflow-hidden)
//    • Number + title: text-text-primary → text-text-dark
//    • Arrow icon: white → black (two stacked icons, cross-fade via opacity)
//  Category block images: fade + slide up on scroll via useInView

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SecHeading } from "../components/UI/Secheading.jsx";
import CTASection from "../components/sections/Cta.jsx";
import useInView from "../hooks/useInView.js";

import { getServicesPageHeader, getServiceCategories, } from "../constants/servicesPageData.js";
import { ArrowBtn } from "../components/UI/ArrowBtn.jsx";
import { useEffect, useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// SubServiceRow
// Props:
//   item  — { number, title, href }
//   serviceId — used to construct link URL
// ─────────────────────────────────────────────────────────────────────────────
const SubServiceRow = ({ item, serviceId }) => (
    <Link
        to={`/services/${serviceId}`}
        className="
      relative overflow-hidden
      flex items-center justify-between gap-4
      border-b border-border-light
      py-8 group
    "
    >
        {/* White fill — slides up from bottom on hover */}
        <span
            aria-hidden="true"
            className="
        absolute inset-0 bg-secondary z-0
        translate-y-full group-hover:translate-y-0
        transition-transform duration-380 ease-[cubic-bezier(0.22,1,0.36,1)]
      "
        />

        {/* Row content — sits above the fill (z-10) */}
        <div className="relative z-10 flex items-center gap-5 min-w-0">

            {/* Number */}
            <span className="
        text-sm font-medium shrink-0
        text-text-dark transition-colors duration-300
      ">
                {item.number}
            </span>

            {/* Title */}
            <span className="
        text-lg md:text-xl font-semibold truncate
        text-text-dark
        transition-colors duration-300
      ">
                {item.title}
            </span>
        </div>

        {/* Arrow icon — two layers stacked, cross-fade on hover */}
        <ArrowBtn
            onClick={() => item.id}
            iconBg="bg-white"
            iconColor="text-text-dark"
            hoverIconBg="group-hover:bg-black"
            hoverIconColor="group-hover:text-text-primary" />
    </Link>
);


// CategoryImages
// Props:
//   images    — [imgUrl1, imgUrl2]
//   altBase   — base alt text for images
// ─────────────────────────────────────────────────────────────────────────────
const CategoryImages = ({ images, altBase }) => {
    const [ref, isInView] = useInView({ threshold: 0.15 });

    return (
        <div
            ref={ref}
            style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? "translateY(0)" : "translateY(32px)",
                transition: "opacity 0.6s ease 100ms, transform 0.6s cubic-bezier(0.22,1,0.36,1) 100ms",
            }}
            className="flex gap-4 h-full"
        >
            {images.map((src, idx) => (
                <div
                    key={idx}
                    className="flex-1 rounded-2xl overflow-hidden"
                >
                    <img
                        src={src}
                        alt={`${altBase} ${idx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                </div>
            ))}
        </div>
    );
};


// ServiceCategoryBlock
// Props:
//   category — from getServiceCategories()
//   index    — used for scroll animation stagger
// ────────────────────────────────────────────────────────────────
const ServiceCategoryBlock = ({ category, index }) => {
    const [ref, isInView] = useInView({ threshold: 0.1 });

    return (
        <div
            ref={ref}
            style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.55s ease ${index * 80}ms, transform 0.55s cubic-bezier(0.22,1,0.36,1) ${index * 80}ms`,
            }}

            className="py-12 md:py-16"
        >
            <div className={`
        grid grid-cols-1 gap-10 lg:gap-16
        ${index % 2 !== 0
                    ? "lg:grid-cols-[4fr_2fr]"   // odd  → images slot=2fr, rows slot=3fr
                    : "lg:grid-cols-[2fr_4fr]"   // even → rows slot=3fr, images slot=2fr
                }
      `}>


                <div className={index % 2 !== 0 ? "md:order-2" : "md:order-1"}>

                    {/* ── Left: Category title + sub-service rows ── */}
                    <div >
                        {/* Category title */}
                        <h3 className="
            text-text-dark font-medium
            text-2xl md:text-2xl lg:text-3xl
            tracking-tight mb-8
          ">
                            {category.title}
                        </h3>

                        {/* Sub-service rows — border-t closes the top of the list */}
                        <div className="border-t border-border-light">
                            {category.subServices.map((src) => (
                                <SubServiceRow key={src.slug} item={src} serviceId={category.id} />
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Right: Two images side by side ── */}
                <div className={`w-full ${index % 2 !== 0 ? "md:order-1" : "md:order-2"}`}
                    style={{ minHeight: "240px" }}>
                    <CategoryImages
                        images={category.images}
                        altBase={category.title}
                    />
                </div>

            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// ServicesHero
const ServicesHero = ({ heading, subtitle }) => (
    <section className="bg-bg-secondary pt-36 pb-16 lg:pt-44 lg:pb-6">
        <div className="max-w-330 mx-auto px-3">

            <div className="grid md:grid-cols-2 gap-6">

                {/* Large heading — split into two lines matching Kenzo's double-render style */}
                <SecHeading
                    title={heading}
                    text="lg:text-6xl"
                    font='font-extrabold'
                />

                {/* Subtitle */}
                <div>
                    <p className="text-black/50 font-thin md:text-lg max-w-xl mt-4 tracking-tight">
                        {subtitle}
                    </p>
                </div>

            </div>
        </div>
    </section>
);

// ─────────────────────────────────────────────────────────────────────────────



// ServicesPage  (default export)
// ─────────────────────────────────────────────────────────────────────────────
const ServicesPage = () => {
    const header = getServicesPageHeader();
    const categories = getServiceCategories;
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [])





    return (
        <main className="relative">

            {/* ── 1. Hero ── */}
            <div className={`sticky top-0 transition-all duration-300
                ${scrolled ? "blur-md opacity-40 bg-bg-main" : 'blur-none bg-transparent opacity-100'
                }`} >

                <ServicesHero
                    heading={header.heading}
                    subtitle={header.subtitle}
                />
            </div>

            {/* ── 2. Category blocks ── */}
            <section className="pb-20 lg:pb-28">
                <div className="max-w-330 mx-auto px-3">
                    {categories.map((category, index) => (
                        <ServiceCategoryBlock
                            key={category.id}
                            category={category}
                            index={index}
                        />
                    ))}
                </div>
            </section>


            {/* ── 3. CTA Section ── */}
            <CTASection />

        </main>
    );
};

export default ServicesPage;