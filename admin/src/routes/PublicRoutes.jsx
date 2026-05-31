import React, { useState, useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import api from '../services/api'

const PublicRoutes = () => {
  const [ok, setOk] = useState(null)

  
  const getingMe = async () => {
    try {
      const response = await api.get('api/auth/getMe');

      if (response.status === 200) {
        setOk(true)
      }

    }
    catch (error) {
      console.log(error.message)
      setOk(false);
    }
  }

  useEffect(() => {
    getingMe()
  }, [])

  if (ok === null) return <p>checking auth</p>
  if (ok) return <Navigate to='/' />
  if (!ok) return <Outlet />


}

export default PublicRoutes