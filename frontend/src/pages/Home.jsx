import React from 'react'
import Team from '../components/sections/Team'
import About from '../components/sections/About'

const Home = () => {


    return (
        <>
            <h1 className='text-3xl font-bold text-center mt-10'>Welcome to the Home Page</h1>
            <About />
            <Team />
        </>
    )
}

export default Home