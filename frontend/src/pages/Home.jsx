import React from 'react'
import OurTeam from '../components/sections/OurTeam'
import About from '../components/sections/About'
import FAQ from '../components/sections/FAQ'
import Cta from '../components/sections/Cta'
import Services from '../components/sections/Services'



const Home = () => {


    return (
        <>
            <main className='min-h-auto w-full'>

                <About />

                <OurTeam />

                <Services />

                <FAQ />

                <Cta />
            </main>

        </>
    )
}

export default Home