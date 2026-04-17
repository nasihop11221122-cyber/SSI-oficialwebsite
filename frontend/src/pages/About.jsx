import React from 'react'
import ValuesComponent from "../components/sections/AboutSection/ValuesComponent.jsx"
import AboutusComponent from '../components/sections/AboutSection/AboutusComponent.jsx'
import StoryComponent from '../components/sections/AboutSection/StoryComponent.jsx'
import OurTeam from '../components/sections/OurTeam'
import Testimonial from '../components/sections/AboutSection/Testimonial.jsx'


const About = () => {
    return (
        <>
            <main className='p-10'>
                <AboutusComponent />
                <StoryComponent />
                <ValuesComponent />
                <OurTeam />
                <Testimonial />
            </main>

        </>
    )
}

export default About
