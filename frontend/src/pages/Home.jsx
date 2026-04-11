import React from 'react'
// import Team from '../components/sections/Team'
import OurTeam from '../components/sections/OurTeam'
// import Demo from '../components/sections/Demo'
import About from '../components/sections/About'

const Home = () => {


    return (
        <>
            <main className='min-h-auto w-full'>
                <h1 className='text-3xl font-bold text-center mt-10'>Welcome to the Home Page</h1>
                <About />
                <OurTeam />
            </main>

        </>
    )
}

export default Home