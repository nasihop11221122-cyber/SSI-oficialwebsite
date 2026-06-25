import React from 'react'
import OurTeam from '../components/sections/OurTeam'
import About from '../components/sections/About'
import FAQ from '../components/sections/FAQ'
import Cta from '../components/sections/Cta'
import Services from '../components/sections/Services'
import Projects from '../components/sections/Projects'
import HeroSection from '../components/sections/Hero'
import { Helmet } from "react-helmet-async";


const Home = () => {


    return (
        <>

            <Helmet>
                <title>SSI Bannu | Best Software House in Bannu</title>
                <meta name="description" content="SSI Bannu provides web development, software solutions and IT courses in Bannu." />
                <meta name="keywords" content="software house in Bannu, web development Bannu, IT courses Bannu" />

                <link rel="canonical" href="https://www.ssibannu.com/" />

                <meta property="og:url" content="https://www.ssibannu.com/" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="SSI Bannu" />
                <meta property="og:description" content="Best IT and Software Academy in Bannu" />
                <meta property="og:image" content="https://res.cloudinary.com/dzo12ba3f/image/upload/v1777612042/ssiLogo_xzv8qq.png" />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
            </Helmet>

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