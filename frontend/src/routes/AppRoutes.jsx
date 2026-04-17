import React from 'react'
import Home from '../pages/Home'
import { Route, Routes } from 'react-router-dom'
import About from '../pages/About'
import Projects from '../pages/Projects'
import ProjectLayout from '../pages/ProjectLayout'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const AppRoutes = () => {


    return (
        <div className=''>

        <Navbar/>
        
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/projects' element={<Projects/>}/>
                <Route path='/projectlayout' element={<ProjectLayout/>}/>
            </Routes>

            <Footer/>
        </div>
    )
}

export default AppRoutes