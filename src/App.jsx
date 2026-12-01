import Home from './User/pages/Home'
import Books from './User/pages/Books'
import Profile from './User/pages/Profile'
import View from './User/pages/View'
import Contact from './User/pages/Contact'

// Admin
import AdminDashboard from "./Admin/pages/AdminDashboard"
import AdminResources from "./Admin/pages/AdminResourcse"
import AdminSettings from "./Admin/pages/AdminSettings"

// Guest users
import Auth from "./pages/Auth"
import Pnf from "./pages/Pnf"

import Preloader from "./components/Preloader"
import { useState, useEffect, useContext } from 'react'
import { Route, Routes } from 'react-router-dom'

import PaymentSuccess from './User/pages/PaymentSuccess'
import PaymentError from './User/pages/PaymentError'

import { routeGuardContext } from './ContexAPI/RouteGuard'

function App() {

  const [isLoading, setIsLoading] = useState(true)

  const { role } = useContext(routeGuardContext)

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }, [])

  return (
    <>
      <Routes>

        <Route path='/' element={isLoading ? <Preloader /> : <Home />} />

        <Route path='/contact' element={<Contact />} />
        <Route path='/books' element={<Books />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth insideRegister />} />

        {
          role == "user" &&
          <>
            <Route path='/profile/:id' element={<Profile />} />
            <Route path='/books/:id' element={<View />} />
            <Route path='/payment-success' element={<PaymentSuccess />} />
            <Route path='/payment-failed' element={<PaymentError />} />
          </>
        }

        {
          role == "admin" &&
          <>
            <Route path='/admin/dashboard' element={isLoading ? <Preloader /> : <AdminDashboard />} />
            <Route path='/admin/resources' element={<AdminResources />} />
            <Route path='/admin/settings' element={<AdminSettings />} />
          </>
        }

        <Route path='*' element={<Pnf />} />

      </Routes>
    </>
  )
}

export default App