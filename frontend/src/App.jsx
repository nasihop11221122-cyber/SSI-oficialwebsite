import React from 'react'
import AppRoutes from './routes/AppRoutes'
import { BackToTop } from './components/common/BackToTop'

const App = () => {


  return (
    <>
      <AppRoutes />
      
      {/* Back to top */}
          <BackToTop />
    </>
  )
}

export default App