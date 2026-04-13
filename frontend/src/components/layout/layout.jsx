import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

const layout = () => {


    return (
        <>
            <nav className='p-2'>
                <Navbar />
            </nav>


            <main className='p-2 min-h-auto w-full'>
                <Outlet />
            </main>


            <footer className='w-full'>
                <Footer />
            </footer>
        </>
    )
}

export default layout