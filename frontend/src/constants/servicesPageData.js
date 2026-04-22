export const getServices = () =>
    [
        {
            id: 1,
            number: "(01)",
            slug: "web-design-development",
            title: "Web Design & Development",
            subtitle: "Custom websites for businesses and brands that stand out in the digital landscape.",
            href: "/services/web-design-development",
            image: "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/687cd8ca09d11e7ccc05c541_Service-Image-1.webp",
            heroImages: [
                "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/6884fce7150f03a43ec5dcc8_Service-Single-1.webp",
                "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/6884fcea486e9c6d7e17039a_Service-Single-2.webp",
            ],
            richImage: "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/6880c4f2bc7d9be55a25a2c1_Service-Rich-Image.webp",
            tags: ["Web Design", "Web development", "No code", "Webflow", "Style guide"],
            extraCount: 6,
        },
        {
            id: 2,
            number: "(02)",
            slug: "ux-strategy-research",
            title: "UX Strategy & Research",
            subtitle: "Custom websites for businesses and brands that stand out in the digital landscape.",
            href: "/services/ux-strategy-research",
            image: "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/687cd881b6d8d84393b67a33_Service-Image-2.webp",
            heroImages: [
                "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687f735bd5d6515221b97933_Service-Item-1.webp",
                "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687f735aa15eea35bfe6c1c5_Service-Item-2.webp",
            ],
            richImage: "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/6880c4f2bc7d9be55a25a2c1_Service-Rich-Image.webp",
            tags: ["UI/UX", "Desk research", "User journey", "User flow", "Mood boarding"],
            extraCount: 6,
        },
        {
            id: 3,
            number: "(03)",
            slug: "mobile-app-design",
            title: "Mobile App Design",
            subtitle: "Custom websites for businesses and brands that stand out in the digital landscape.",
            href: "/services/mobile-app-design",
            image: "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/687cd8406681071a446eeb15_Service-Image-3.webp",
            heroImages: [
                "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/6880f2f0f43388fe6ca8ee1b_4a8a9e52ad167ac54d741cd13af792da_Service-Single-1.png",
                "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/6880f2f00261182681df0a72_Service-Single-2.webp",
            ],
            richImage: "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/6880c4f2bc7d9be55a25a2c1_Service-Rich-Image.webp",
            tags: ["SaaS", "Mobile app", "UI/UX", "Product design", "Design system"],
            extraCount: 6,
        },
        {
            id: 4,
            number: "(04)",
            slug: "branding-identity",
            title: "Branding & Identity",
            subtitle: "Custom websites for businesses and brands that stand out in the digital landscape.",
            href: "/services/branding-identity",
            image: "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/687cd7c764503b3bbf4471da_Service-Image-4.webp",
            heroImages: [
                "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687f735bd5d6515221b97933_Service-Item-1.webp",
                "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687f735aa15eea35bfe6c1c5_Service-Item-2.webp",
            ],
            richImage: "https://cdn.prod.website-files.com/687ccf19e1fe8d45c8712872/6880c4f2bc7d9be55a25a2c1_Service-Rich-Image.webp",
            tags: ["Branding", "Logo Design", "Rebranding", "Typography", "Guidelines"],
            extraCount: 6,
        },
    ]



// ─────────────────────────────────────────────────────────────────────────────
// 2. getServicesPageHeader()
//
// Hero heading + subtitle text at the top of /services listing page.
// ─────────────────────────────────────────────────────────────────────────────
export const getServicesPageHeader = () => ({
    heading: "All Our Services",
    subtitle: "Explore all the ways we help businesses grow — from strategy and design to execution and beyond.",
});


// ─────────────────────────────────────────────────────────────────────────────
// 3. getServiceCategories()
//
// The 4 grouped categories on the /services listing page.
// Each category has:
//   id          — unique number
//   title       — category name (matches getServices() title)
//   slug        — links back to main service detail
//   images      — [img1, img2] shown beside the sub-service list
//   subServices — array of individual sub-service rows
//     └── number  — "(01)" etc.
//     └── title   — sub-service name
//     └── slug    — URL slug for sub-service detail page
//     └── href    — full path
// ─────────────────────────────────────────────────────────────────────────────
export const getServiceCategories = [
    {
        id: 1,
        title: "UX Strategy & Research",
        slug: "ux-strategy-research",
        images: [
            "/images/services/UI-UX.webp",
        ],
        subServices: [
            { number: "(01)", title: "User Research", slug: "user-research", href: "/services/user-research" },
            { number: "(02)", title: "UX Audits", slug: "ux-audits", href: "/services/ux-audits" },
            { number: "(03)", title: "Wireframing & Prototyping", slug: "wireframing-prototyping", href: "/services/wireframing-prototyping" },
            { number: "(04)", title: "User Testing", slug: "user-testing", href: "/services/user-testing" },
        ],
    },
    {
        id: 2,
        title: "Mobile App Design",
        slug: "mobile-app-design",
        images: [
            "/images/services/Mobile-app-design.webp",
        ],
        subServices: [
            { number: "(01)", title: "iOS & Android UI Design", slug: "ios-android-ui-design", href: "/services/ios-android-ui-design" },
            { number: "(02)", title: "Onboarding Experience Design", slug: "onboarding-experience-design", href: "/services/onboarding-experience-design" },
            { number: "(03)", title: "Microinteraction & Animation", slug: "microinteraction-animation", href: "/services/microinteraction-animation" },
            { number: "(04)", title: "App Redesign", slug: "app-redesign", href: "/services/app-redesign" },
        ],
    },
    {
        id: 3,
        title: "Branding & Identity",
        slug: "branding-identity",
        images: [
            "/images/services/branding.webp",

        ],
        subServices: [
            { number: "(01)", title: "Logo & Visual Identity", slug: "logo-visual-identity", href: "/services/logo-visual-identity" },
            { number: "(02)", title: "Brand Strategy", slug: "brand-strategy", href: "/services/brand-strategy" },
            { number: "(03)", title: "Social Media Branding", slug: "social-media-branding", href: "/services/social-media-branding" },
            { number: "(04)", title: "Brand Guidelines", slug: "brand-guidelines", href: "/services/brand-guidelines" },
        ],
    },
    {
        id: 4,
        title: "Web Design & Development",
        slug: "web-design-development",
        images: [
            "/images/services/web-design.webp",
        ],
        subServices: [
            { number: "(01)", title: "Custom Website Design", slug: "custom-website-design", href: "/services/custom-website-design" },
            { number: "(02)", title: "Webflow Development", slug: "webflow-development", href: "/services/webflow-development" },
            { number: "(03)", title: "Landing Page Design", slug: "landing-page-design", href: "/services/landing-page-design" },
            { number: "(04)", title: "Website Redesign", slug: "website-redesign", href: "/services/website-redesign" },
        ],
    },
];


// Usage:
//   const service = getServiceBySlug("mobile-app-design");
// ─────────────────────────────────────────────────────────────────────────────
export const getServiceById = (id) => {
    return getServices().find((s) => { return Number(s.id) == Number(id) }) ?? null;
}


// ─────────────────────────────────────────────────────────────────────────────
// 5. getServiceBenefits()
//
// The 4 benefits bullets — identical on ALL 4 service detail pages.
// Each benefit:
//   title   — bold label
//   body    — description text
// ─────────────────────────────────────────────────────────────────────────────
export const getServiceBenefits = () => [
    {
        title: "Expert-Led",
        body: "Our team brings years of experience designing for digital products across industries. We know what works—and what delights.",
    },
    {
        title: "User-First",
        body: "We champion the user's needs at every step, ensuring intuitive navigation, clarity, and minimal friction.",
    },
    {
        title: "Quality Assurance",
        body: "We test rigorously to ensure each interaction feels natural and every experience delivers on its promise.",
    },
    {
        title: "Efficient & Scalable",
        body: "We create design systems and reusable components that speed up development while maintaining consistency.",
    },
];

// ─────────────────────────────────────────────────────────────────────────────
// 6. getServiceBodyContent()
//
// The rich-text body content — identical on ALL 4 service detail pages.
// Structured as separate named sections so each can be rendered independently.
//
// Sections:
//   aboutHeading       — "About This Service?"
//   aboutParagraph1    — First body paragraph
//   aboutParagraph2    — Second body paragraph
//   tuningHeading      — "Tuning in to what really matters?"
//   tuningParagraph1   — First paragraph under tuning heading
//   tuningParagraph2   — Second paragraph
//   whyHeading         — "why you should take the service"
//   whyParagraph1      — First paragraph
//   whyParagraph2      — Second paragraph
//   whyParagraph3      — Third paragraph
// ─────────────────────────────────────────────────────────────────────────────
export const getServiceBodyContent = () => ({
    aboutHeading: "About This Service?",

    aboutParagraph1:
        "Our UX design process starts with a deep understanding of your users, goals, and product vision. We collaborate closely with you to define clear objectives, explore user behavior, and translate insights into meaningful design solutions. Whether it's a fresh idea or a redesign of an existing experience, we ensure every screen we design adds clarity, usability, and business value.",

    aboutParagraph2:
        "From SaaS platforms to mobile apps, we design scalable, user-friendly interfaces that turn complex workflows into intuitive journeys.",

    tuningHeading: "Tuning in to what really matters?",

    tuningParagraph1:
        "We don't just design what looks good—we design what works. Through research, empathy mapping, user flows, and testing, we decode what your users truly need. From onboarding to engagement to retention, we craft digital experiences that serve real business outcomes.",

    tuningParagraph2:
        "Whether it's improving usability, increasing conversions, or reducing churn, our goal is always the same: creating intuitive, accessible, and enjoyable experiences that people want to come back to. We believe that great UX isn't just a feature—it's the foundation of a successful product.",

    whyHeading: "why you should take the service",

    whyParagraph1:
        "Your product's experience is often the difference between users staying—or bouncing. We help you build clarity, trust, and emotional connection through smart design.",

    whyParagraph2:
        "Whether you're launching something new or improving an existing product, our UX team delivers tailored design strategies that balance creativity with practicality. From early wireframes to pixel-perfect prototypes, we focus on what matters most—your users.",

    whyParagraph3:
        "Let's turn your ideas into experiences people love.",
});

// ─────────────────────────────────────────────────────────────────────────────
// 7. getServiceCTAImages()
//
// The floating/scrolling images used in the CTA section at the bottom
// of every service detail page (same images as the homepage CTA section).
//
// left  — column that scrolls UP
// right — column that scrolls DOWN
// ─────────────────────────────────────────────────────────────────────────────
export const getServiceCTAImages = () => ({
    left: [
        {
            id: 1,
            src: "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687cf32d2784720960d2a3d5_39690a3e16a833b356da9726ca829c8c_Cta-Image-3.webp",
            alt: "CTA image 3",
        },
        {
            id: 2,
            src: "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687cf63fe07bbbdecbe828a0_43d2b8e3667a5385895a5ad7d564addb_Cta-1.webp",
            alt: "CTA image 1",
        },
        {
            id: 3,
            src: "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687cf3249ecf4c4ba9766b4b_9d88df76e699f2ac94a694baf1daa3cb_Cta-Image-2.webp",
            alt: "CTA image 2",
        },
        {
            id: 4,
            src: "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687cf32a0221c9c836685a9e_2ff276475e08410e1691334ff75e4628_Cta-Image-1.webp",
            alt: "CTA image 1",
        },
    ],
    right: [
        {
            id: 1,
            src: "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687cf323d6b1328624a1f629_c7a39e289b9488c9823c7a3203ed941a_Cta-Image-5.webp",
            alt: "CTA image 5",
        },
        {
            id: 2,
            src: "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687cf32d41cc245f5cea0572_34ba61276a6fa94c26aeb4a0895ceec3_Cta-Image-4.webp",
            alt: "CTA image 4",
        },
        {
            id: 3,
            src: "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687cf323d6b1328624a1f629_c7a39e289b9488c9823c7a3203ed941a_Cta-Image-5.webp",
            alt: "CTA image 5",
        },
        {
            id: 4,
            src: "https://cdn.prod.website-files.com/686650baf173ca1d17762a9e/687cf32d41cc245f5cea0572_34ba61276a6fa94c26aeb4a0895ceec3_Cta-Image-4.webp",
            alt: "CTA image 4",
        },
    ],
});


