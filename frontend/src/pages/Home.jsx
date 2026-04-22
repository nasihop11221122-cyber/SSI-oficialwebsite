import React from 'react'
import OurTeam from '../components/sections/OurTeam'
import About from '../components/sections/About'
import FAQ from '../components/sections/FAQ'
import Cta from '../components/sections/Cta'
import Services from '../components/sections/Services'
import Projects from '../components/sections/Projects'
import HeroSection from '../components/sections/Hero'



const Home = () => {


    return (
        <>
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