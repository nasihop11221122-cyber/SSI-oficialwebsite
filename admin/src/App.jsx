import React from 'react'
import AdminRoutes from './routes/AdminRoutes'
import Sidebar from './components/common/Sidebar'

const App = () => {


  return (
    <div className='flex'>
    <Sidebar/>
      <AdminRoutes />
    </div>
  )
}

export default App