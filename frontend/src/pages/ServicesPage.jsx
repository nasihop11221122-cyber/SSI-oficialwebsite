





import { Link } from "react-router-dom";
import { SecHeading } from "../components/UI/Secheading.jsx";
import CTASection from "../components/sections/Cta.jsx";
import useInView from "../hooks/useInView.js";
import { SSI_SERVICES } from "../constants/servicesPageData.js";
import { getServicesPageHeader } from "../constants/servicesPageData.js";
import { ArrowBtn } from "../components/UI/ArrowBtn.jsx";
import { useState, useEffect } from "react";

const SubServiceRow = ({ item, serviceId }) => (
    <Link
        to={`/services/${item.id}`}
        className="relative overflow-hidden flex items-center justify-between gap-4 border-b border-border-light py-8 group"
    >
        <span
            aria-hidden="true"
            className="absolute inset-0 bg-secondary z-0 translate-y-full group-hover:translate-y-0 transition-transform duration-380 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
        <div className="relative z-10 flex items-center gap-5 min-w-0">
            <span className="text-sm font-medium shrink-0 text-text-dark transition-colors duration-300">
                {item.number}
            </span>
            <span className="text-lg md:text-xl font-semibold truncate text-text-dark transition-colors duration-300">
                {item.title}
            </span>
        </div>
        <ArrowBtn
            iconBg="bg-white"
            iconColor="text-text-dark"
            hoverIconBg="group-hover:bg-black"
            hoverIconColor="group-hover:text-text-primary"
        />
    </Link>
);

const ServiceCategoryBlock = ({ category, index }) => {
    const [ref, isInView] = useInView({ threshold: 0.1 });
    const imageRight = index % 2 === 0;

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
            <div className={`grid grid-cols-1 gap-10 lg:gap-16 ${imageRight ? "lg:grid-cols-[4fr_2fr]" : "lg:grid-cols-[2fr_4fr]"}`}>

                {/* Subcategory rows */}
                <div className={imageRight ? "order-1" : "order-2"}>
                    <h3 className="text-text-dark font-medium text-2xl md:text-2xl lg:text-3xl tracking-tight mb-8">
                        {category.title}
                    </h3>
                    <div className="border-t border-border-light">
                        {category.subCategories.map((sub, i) => (
                            <SubServiceRow key={sub.id} item={{ ...sub, number: String(i + 1).padStart(2, "0") }} />
                        ))}
                    </div>
                </div>

                {/* Thumbnail */}
                <div
                    className={`w-full rounded-2xl overflow-hidden ${imageRight ? "order-2" : "order-1"}`}
                    style={{ minHeight: "240px" }}
                >
                    <img
                        src={category.thumbnail}
                        alt={category.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                </div>

            </div>
        </div>
    );
};

const ServicesHero = ({ heading, subtitle }) => (
    <section className="bg-bg-secondary pt-36 pb-16 lg:pt-44 lg:pb-6">
        <div className="max-w-330 mx-auto px-3">
            <div className="grid md:grid-cols-2 gap-6">
                <SecHeading title={heading} text="lg:text-6xl" font="font-extrabold" />
                <p className="text-black/50 font-thin md:text-lg max-w-xl mt-4 tracking-tight">
                    {subtitle}
                </p>
            </div>
        </div>
    </section>
);

const ServicesPage = () => {
    const header = getServicesPageHeader();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <main className="relative">

            <div className={`sticky top-0 transition-all duration-300 ${scrolled ? "blur-md opacity-40 bg-bg-main" : "blur-none bg-transparent opacity-100"}`}>
                <ServicesHero heading={header.heading} subtitle={header.subtitle} />
            </div>

            <section className="pb-20 lg:pb-28">
                <div className="max-w-330 mx-auto px-3">
                    {SSI_SERVICES.map((category, index) => (
                        <ServiceCategoryBlock key={category.id} category={category} index={index} />
                    ))}
                </div>
            </section>

            <CTASection />

        </main>
    );
};

export default ServicesPage;




















// import { Link } from "react-router-dom";
// import { SecHeading } from "../components/UI/Secheading.jsx";
// import CTASection from "../components/sections/Cta.jsx";
// import useInView from "../hooks/useInView.js";
// import { SSI_SERVICES } from "../constants/servicesPageData.js";
// import { getServicesPageHeader, getServiceCategories, } from "../constants/servicesPageData.js";
// import { ArrowBtn } from "../components/UI/ArrowBtn.jsx";
// import { useEffect, useState } from "react";

// // ─────────────────────────────────────────────────────────────────────────────
// // SubServiceRow
// // Props:
// //   item  — { number, title, href }
// //   serviceId — used to construct link URL
// // ─────────────────────────────────────────────────────────────────────────────
// const SubServiceRow = ({ item, serviceId }) => (
//     <Link
//         to={`/services/${serviceId}`}
//         className="
//       relative overflow-hidden
//       flex items-center justify-between gap-4
//       border-b border-border-light
//       py-8 group
//     "
//     >
//         {/* White fill — slides up from bottom on hover */}
//         <span
//             aria-hidden="true"
//             className="
//         absolute inset-0 bg-secondary z-0
//         translate-y-full group-hover:translate-y-0
//         transition-transform duration-380 ease-[cubic-bezier(0.22,1,0.36,1)]
//       "
//         />

//         {/* Row content — sits above the fill (z-10) */}
//         <div className="relative z-10 flex items-center gap-5 min-w-0">

//             {/* Number */}
//             <span className="
//         text-sm font-medium shrink-0
//         text-text-dark transition-colors duration-300
//       ">
//                 {item.number}
//             </span>

//             {/* Title */}
//             <span className="
//         text-lg md:text-xl font-semibold truncate
//         text-text-dark
//         transition-colors duration-300
//       ">
//                 {item.title}
//             </span>
//         </div>

//         {/* Arrow icon — two layers stacked, cross-fade on hover */}
//         <ArrowBtn
//             onClick={() => item.id}
//             iconBg="bg-white"
//             iconColor="text-text-dark"
//             hoverIconBg="group-hover:bg-black"
//             hoverIconColor="group-hover:text-text-primary" />
//     </Link>
// );


// // CategoryImages
// // Props:
// //   images    — [imgUrl1, imgUrl2]
// //   altBase   — base alt text for images
// // ─────────────────────────────────────────────────────────────────────────────
// const CategoryImages = ({ images, altBase }) => {
//     const [ref, isInView] = useInView({ threshold: 0.15 });

//     return (
//         <div
//             ref={ref}
//             style={{
//                 opacity: isInView ? 1 : 0,
//                 transform: isInView ? "translateY(0)" : "translateY(32px)",
//                 transition: "opacity 0.6s ease 100ms, transform 0.6s cubic-bezier(0.22,1,0.36,1) 100ms",
//             }}
//             className="flex gap-4 h-full"
//         >
//             {images.map((src, idx) => (
//                 <div
//                     key={idx}
//                     className="flex-1 rounded-2xl overflow-hidden"
//                 >
//                     <img
//                         src={src}
//                         alt={`${altBase} ${idx + 1}`}
//                         className="w-full h-full object-cover"
//                         loading="lazy"
//                     />
//                 </div>
//             ))}
//         </div>
//     );
// };


// // ServiceCategoryBlock
// // Props:
// //   category — from getServiceCategories()
// //   index    — used for scroll animation stagger
// // ────────────────────────────────────────────────────────────────
// const ServiceCategoryBlock = ({ category, index }) => {
//     const [ref, isInView] = useInView({ threshold: 0.1 });

//     return (
//         <div
//             ref={ref}
//             style={{
//                 opacity: isInView ? 1 : 0,
//                 transform: isInView ? "translateY(0)" : "translateY(24px)",
//                 transition: `opacity 0.55s ease ${index * 80}ms, transform 0.55s cubic-bezier(0.22,1,0.36,1) ${index * 80}ms`,
//             }}

//             className="py-12 md:py-16"
//         >
//             <div className={`
//         grid grid-cols-1 gap-10 lg:gap-16
//         ${index % 2 !== 0
//                     ? "lg:grid-cols-[4fr_2fr]"   // odd  → images slot=2fr, rows slot=3fr
//                     : "lg:grid-cols-[2fr_4fr]"   // even → rows slot=3fr, images slot=2fr
//                 }
//       `}>


//                 <div className={index % 2 !== 0 ? "md:order-2" : "md:order-1"}>

//                     {/* ── Left: Category title + sub-service rows ── */}
//                     <div >
//                         {/* Category title */}
//                         <h3 className="
//             text-text-dark font-medium
//             text-2xl md:text-2xl lg:text-3xl
//             tracking-tight mb-8
//           ">
//                             {category.title}
//                         </h3>

//                         {/* Sub-service rows — border-t closes the top of the list */}
//                         <div className="border-t border-border-light">
//                             {category.subServices.map((src) => (
//                                 <SubServiceRow key={src.slug} item={src} serviceId={category.id} />
//                             ))}
//                         </div>
//                     </div>
//                 </div>

//                 {/* ── Right: Two images side by side ── */}
//                 <div className={`w-full ${index % 2 !== 0 ? "md:order-1" : "md:order-2"}`}
//                     style={{ minHeight: "240px" }}>
//                     <CategoryImages
//                         images={category.images}
//                         altBase={category.title}
//                     />
//                 </div>

//             </div>
//         </div>
//     );
// };

// // ─────────────────────────────────────────────────────────────────────────────
// // ServicesHero
// const ServicesHero = ({ heading, subtitle }) => (
//     <section className="bg-bg-secondary pt-36 pb-16 lg:pt-44 lg:pb-6">
//         <div className="max-w-330 mx-auto px-3">

//             <div className="grid md:grid-cols-2 gap-6">

//                 {/* Large heading — split into two lines matching Kenzo's double-render style */}
//                 <SecHeading
//                     title={heading}
//                     text="lg:text-6xl"
//                     font='font-extrabold'
//                 />

//                 {/* Subtitle */}
//                 <div>
//                     <p className="text-black/50 font-thin md:text-lg max-w-xl mt-4 tracking-tight">
//                         {subtitle}
//                     </p>
//                 </div>

//             </div>
//         </div>
//     </section>
// );

// // ─────────────────────────────────────────────────────────────────────────────



// // ServicesPage  (default export)
// // ─────────────────────────────────────────────────────────────────────────────
// const ServicesPage = () => {
//     const header = getServicesPageHeader();
//     const categories = getServiceCategories;
//     const [scrolled, setScrolled] = useState(false)

//     useEffect(() => {
//         const onScroll = () => setScrolled(window.scrollY > 50);
//         window.addEventListener('scroll', onScroll, { passive: true });
//         return () => window.removeEventListener('scroll', onScroll);
//     }, [])





//     return (
//         <main className="relative">

//             {/* ── 1. Hero ── */}
//             <div className={`sticky top-0 transition-all duration-300
//                 ${scrolled ? "blur-md opacity-40 bg-bg-main" : 'blur-none bg-transparent opacity-100'
//                 }`} >

//                 <ServicesHero
//                     heading={header.heading}
//                     subtitle={header.subtitle}
//                 />
//             </div>

//             {/* ── 2. Category blocks ── */}
//             <section className="pb-20 lg:pb-28">
//                 <div className="max-w-330 mx-auto px-3">
//                     {categories.map((category, index) => (
//                         <ServiceCategoryBlock
//                             key={category.id}
//                             category={category}
//                             index={index}
//                         />
//                     ))}
//                 </div>
//             </section>


//             {/* ── 3. CTA Section ── */}
//             <CTASection />

//         </main>
//     );
// };

// export default ServicesPage;