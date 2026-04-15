
const SERVICES = [
    {
        id: 1,
        number: "(01)",
        title: "Web Design & Development",
        href: "/services/web-design-development",
        image:
            "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/687cd8ca09d11e7ccc05c541_Service-Image-1.webp",
        // First 4 shown as tags, rest collapsed into +N
        tags: ["Web Design", "Web development", "No code", "Web flow", "Style guide"],
        extraCount: 6,
    },
    {
        id: 2,
        number: "(02)",
        title: "UX Strategy & Research",
        href: "/services/ux-strategy-research",
        image:
            "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/687cd881b6d8d84393b67a33_Service-Image-2.webp",
        tags: ["UI/UX", "Desk research", "User journey", "User flow", "Mood boarding"],
        extraCount: 6,
    },
    {
        id: 3,
        number: "(03)",
        title: "Mobile App Design",
        href: "/services/mobile-app-design",
        image:
            "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/687cd8406681071a446eeb15_Service-Image-3.webp",
        tags: ["SaaS", "Mobile app", "UI/UX", "Product design", "Design system"],
        extraCount: 6,
    },
    {
        id: 4,
        number: "(04)",
        title: "Branding & Identity",
        href: "/services/branding-identity",
        image:
            "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/687cd7c764503b3bbf4471da_Service-Image-4.webp",
        tags: ["Branding", "Logo Design", "Rebranding", "Typography", "Guidelines"],
        extraCount: 6,
    },
];

import { useState } from "react";
import { ArrowBtn } from "../UI/ArrowBtn";
import { SecHeading } from "../UI/Secheading";

const VISIBLE_TAGS = 3;

// ─── Service Row ─────────────────────────────────────────────────────
const ServiceRow = ({
    service,
    isExpanded,
    onMouseEnter,
    onMouseLeave,
    onClick,
}) => (
    <div
        className="w-full relative overflow-hidden border-b border-gray-200 cursor-pointer group"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onClick={onClick}
    >
        {/* Background Fill */}
        <div
            className="absolute inset-0 bg-secondary z-0 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
                transform: isExpanded ? "translateY(0%)" : "translateY(100%)",
            }}
        />

        {/* Content */}
        <div className="relative grid z-10 py-6 md:py-7">

            {/* ── TOP ROW ── */}
            <div className="flex items-center justify-between gap-4 p-4">

                {/* LEFT: NUMBER */}
                <div className="flex gap-10">
                    <div>
                        <span className="text-xl font-medium shrink-0 p-6">
                            {service.number}
                        </span>
                    </div>

                    <div className="flex items-center min-w-0">
                        <h3 className="text-xl md:text-2xl font-medium text-text-dark truncate">
                            {service.title}
                        </h3>
                    </div>
                </div>

                {/* RIGHT: ICON */}
                <div className="relative shrink-0 w-8 h-8">

                    {/* Default */}
                    <span
                        className="absolute md:right-4 flex items-center justify-center transition-opacity duration-300"
                        style={{ opacity: isExpanded ? 0 : 1 }}
                    >
                        <ArrowBtn
                            iconBg="bg-gray-50"
                            iconColor="text-text-dark"
                        />
                    </span>

                    {/* Expanded */}
                    <span
                        className="absolute md:right-4 flex items-center justify-end transition-opacity duration-300"
                        style={{ opacity: isExpanded ? 1 : 0 }}
                    >
                        <ArrowBtn
                            iconBg="bg-primary"
                            iconColor="text-text-primary"
                            hoverIconBg="bg-primary"
                            hoverIconColor="text-text-primary"
                        />
                    </span>
                </div>
            </div>

            {/* ── EXPANDED CONTENT ── */}
            <div
                className="overflow-hidden transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                    maxHeight: isExpanded ? "220px" : "0px",
                    opacity: isExpanded ? 1 : 0,
                }}
            >
                <div
                    className="pt-5 flex items-center justify-center gap-4 md:flex-row lg:items-center"
                >


                    {/* IMAGE */}
                    <div className="w-[220px] h-[110px] rounded-xl overflow-hidden">
                        <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />
                    </div>

                    {/* TAGS */}
                    <div className="flex flex-col gap-4">

                        <p className="text-xl font-thin uppercase tracking-widest text-text-dark">
                            Categories
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-2">
                            {service.tags.slice(0, VISIBLE_TAGS).map((tag) => (
                                <span
                                    key={tag}
                                    className="
                                    px-3 py-1 rounded-lg bg-gray-100
                                 text-text-muted text-medium"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>


                    </div>



                </div>
            </div>
        </div>
    </div>
);

// ─── Services Section ────────────────────────────────────────────────
const Services = () => {
    const [hoveredId, setHoveredId] = useState(null);
    const [activeId, setActiveId] = useState(null);

    const handleMouseEnter = (id) => setHoveredId(id);
    const handleMouseLeave = () => setHoveredId(null);

    const handleClick = (id) => {
        setActiveId((prev) => (prev === id ? null : id));
    };

    const isExpanded = (id) =>
        hoveredId === id || activeId === id;

    return (
        <section className="bg-bg-dark py-20 lg:py-28">
            <div className="max-w-[1320px] mx-auto">

                {/* HEADER */}
                <div className="mb-10">
                    <ArrowBtn
                        label="Our Services"
                        iconBg="bg-black"
                        iconColor="text-white"
                        textColor="text-black"
                        padding="px-2 py-2"
                        hoverBtnBg="hover:bg-white"
                        hoverIconBg="group-hover:bg-black"
                        hoverTextColor="group-hover:text-black"
                    />
                </div>

                <div className="mb-12">
                    <SecHeading title={["See our all services"]} />
                </div>

                {/* SERVICES LIST */}
                <div className="w-full">
                    {SERVICES.map((service) => (
                        <ServiceRow
                            key={service.id}
                            service={service}
                            isExpanded={isExpanded(service.id)}
                            onMouseEnter={() => handleMouseEnter(service.id)}
                            onMouseLeave={handleMouseLeave}
                            onClick={() => handleClick(service.id)}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Services;
