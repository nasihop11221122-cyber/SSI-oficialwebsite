import React from 'react'
import Home from '../pages/Home'
import { Route, Routes } from 'react-router-dom'
import About from '../pages/About'
import Projects from '../pages/Projects'
import ProjectLayout from '../pages/ProjectLayout'
import Navbar from '../components/layout/Navbar'

const AppRoutes = () => {


    return (
        <>

        <Navbar/>
        
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/projects' element={<Projects/>}/>
                <Route path='/projectlayout' element={<ProjectLayout/>}/>
            </Routes>
        </>
    )
}

export default AppRoutes