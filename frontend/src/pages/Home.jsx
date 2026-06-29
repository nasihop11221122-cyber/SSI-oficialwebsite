// import React from 'react'
// import OurTeam from '../components/sections/OurTeam'
// import About from '../components/sections/About'
// import FAQ from '../components/sections/FAQ'
// import Cta from '../components/sections/Cta'
// import Services from '../components/sections/Services'
// import Projects from '../components/sections/Projects'
// import HeroSection from '../components/sections/Hero'
// // import { Helmet } from "react-helmet-async";
// import SEO from '../services/SEO.jsx'


// const Home = () => {


//     return (
//         <>

//             <Helmet>
//                 <title>SSI Bannu | Best Software House in Bannu</title>
//                 <meta name="description" content="SSI Bannu provides web development, software solutions and IT courses in Bannu." />
//                 <meta name="keywords" content="software house in Bannu, web development Bannu, IT courses Bannu" />

//                 <link rel="canonical" href="https://www.ssibannu.com/" />

//                 <meta property="og:url" content="https://www.ssibannu.com/" />
//                 <meta property="og:type" content="website" />
//                 <meta property="og:title" content="SSI Bannu" />
//                 <meta property="og:description" content="Best IT and Software Academy in Bannu" />
//                 <meta property="og:image" content="https://res.cloudinary.com/dzo12ba3f/image/upload/v1777612042/ssiLogo_xzv8qq.png" />
//                 <meta property="og:image:width" content="1200" />
//                 <meta property="og:image:height" content="630" />
//             </Helmet>

//             <main className='min-h-auto w-full'>

//                 <HeroSection />

//                 <About />

//                 <Projects />

//                 <Services />

//                 <OurTeam />

//                 <FAQ />

//                 <Cta />
//             </main>

//         </>
//     )
// }

// export default Home


 import React from 'react'
 import OurTeam from '../components/sections/OurTeam'
 import About from '../components/sections/About'
 import FAQ from '../components/sections/FAQ'
 import Cta from '../components/sections/Cta'
 import Services from '../components/sections/Services'
 import Projects from '../components/sections/Projects'
 import HeroSection from '../components/sections/Hero'
 import SEO from '../services/SEO.jsx'

// Courses data for schema
const coursesData = [
    { 
        name: "Web Engineering", 
        description: "Full-stack web development course in Bannu", 
        slug: "web-engineering" 
    },
    { 
        name: "UI/UX Craft", 
        description: "User interface and experience design training", 
        slug: "ui-ux-craft" 
    },
    { 
        name: "Motion Editing", 
        description: "Video editing and motion graphics course", 
        slug: "motion-editing" 
    },
    { 
        name: "Cyber Security", 
        description: "Cybersecurity training and certification", 
        slug: "cyber-security" 
    },
    { 
        name: "Growth Marketing", 
        description: "Digital marketing and growth strategies", 
        slug: "growth-marketing" 
    },
    { 
        name: "React Development", 
        description: "Modern React.js development course", 
        slug: "react-development" 
    },
    { 
        name: "C++ Systems", 
        description: "C++ programming and systems development", 
        slug: "cpp-systems" 
    },
    { 
        name: "Mobile Apps", 
        description: "Mobile app development training", 
        slug: "mobile-apps" 
    },
    { 
        name: "Visual Design", 
        description: "Professional graphic design and visual communication", 
        slug: "visual-design" 
    },
    { 
        name: "3D Experience", 
        description: "3D modeling and animation course", 
        slug: "3d-experience" 
    }
];

const Home = () => {
    return (
        <>
            {/* ✅ SEO Component - All SEO in one place */}
            <SEO
                // Primary Meta Tags
                title="SSI Bannu - Best IT Courses, Software House & Web Development in Bannu"

                description="Join SSI Bannu - the best software house and IT institute in Bannu. Learn web development, cyber security, mobile apps, and start your freelancing career. Professional IT training with practical projects."
                keywords="SSI Bannu, software house in Bannu, web development Bannu, IT courses Bannu, cyber security course Bannu, freelancing course Bannu, web design Bannu, mobile app development Bannu, best IT institute in Bannu, computer courses Bannu, learn coding Bannu, IT training Bannu,best software house in Bannu"
                
                // URL & Images
                url="https://www.ssibannu.com/"
                image="https://res.cloudinary.com/dzo12ba3f/image/upload/v1777612042/ssiLogo_xzv8qq.png"
                imageWidth="1200"
                imageHeight="630"
                
                // Site Info
                siteName="SSI Bannu"
                locale="en_US"
                author="SSI Bannu"
                
                // Location - Bannu Specific
                city="Bannu"
                region="PK-KP"
                
                // Social Media
                twitterCard="summary_large_image"
                
                // Schema Options
                isLocalBusiness={true}
                isCourseList={true}
                courses={coursesData}
                isBreadcrumb={true}
                breadcrumbItems={[
                    { name: "Home", url: "https://www.ssibannu.com/" }
                ]}
                
                // Custom Schema if needed
                // children={<script type="application/ld+json">{/* custom schema */}</script>}
            />

            <main className='min-h-auto w-full'>
                <HeroSection />
                <About />
                <Projects />
                <Services />
                <OurTeam />
                <FAQ />
                <Cta />
            </main>
        </>
    )
}

export default Home