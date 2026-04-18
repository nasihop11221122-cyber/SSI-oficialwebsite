// FOOTER SECTION
export const FooterData = {
    brand: {
        name: "SSIB",
        description:
            "A creative studio crafting bold, user-focused digital experiences.",
        logo: "logo.svg",
    },

    links: [
        {
            title: "Pages",
            items: [
                { label: "Home", link: "/" },
                { label: "About", link: "/about" },
                { label: "Projects", link: "/projects" },
                { label: "Contact", link: "/contact" },
            ],
        },
        {
            title: "Services",
            items: [
                { label: "Web Design", link: "/services/web-design" },
                { label: "Development", link: "/services/development" },
                { label: "Branding", link: "/services/branding" },
                { label: "UI/UX", link: "/services/uiux" },
            ],
        },
    ],

    social: [
        { platform: "Facebook", link: "#" },
        { platform: "Instagram", link: "#" },
        { platform: "Twitter", link: "#" },
        { platform: "LinkedIn", link: "#" },
    ],

    newsletter: {
        heading: "Subscribe to our newsletter",
        placeholder: "Enter your email",
        button: "Subscribe",
    },

    copyright: {
        text: `© ${new Date().getFullYear()} SSIB. All rights reserved.`,
    },
};