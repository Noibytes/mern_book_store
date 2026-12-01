import React, { useState } from 'react'
import { FaFacebookSquare, FaInstagram, FaTwitter } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { FaUser } from 'react-icons/fa'
import { FaGear } from 'react-icons/fa6'
import { FaPowerOff } from 'react-icons/fa'
import { FaBars } from "react-icons/fa";
import { useEffect } from 'react'
import axiosinstance from '../../../api/axiosInstance'
import { useContext } from 'react'
import { routeGuardContext } from '../../ContexAPI/RouteGuard'

function Header() {

  const [token, setToken] = useState("")
  const [dropdown, setDropDown] = useState(false)
  const [toggle, setToggle] = useState(false)
  const [dp, setDp] = useState('')
  const [userid, setUserid] = useState("")
    const { role, setRole, authorisedUser, setAuthorisedUser } = useContext(routeGuardContext)
  

  const navigate = useNavigate()

  useEffect(() => {
    if (
      sessionStorage.getItem("token") &&
      sessionStorage.getItem("user")
    ) {
      const userToken = sessionStorage.getItem("token");
      const user = JSON.parse(sessionStorage.getItem("user"));

      setToken(userToken);
      setDp(user.profilePic || user.profilepic || "")
      setUserid(user._id)
    }
  }, [token]);

  const handleLogout = () => {
    sessionStorage.removeItem("token")
    setAuthorisedUser(false)
    setToken("")
    setDp("")
    setUserid("")
    setDropDown("")
    navigate('/login')
  }

  return (
    <>
      {/* Header top part */}
      <div className='grid grid-cols-3 p-3'>

        {/* logo */}
        <div className='flex item-center'>
          <img src="https://img.magnific.com/free-vector/book-icon_632498-3975.jpg?semt=ais_hybrid&w=740&q=80" alt="" width={'50px'} height={'50px'} />
          <h1 className='text-2xl font-bold ms-2 md:hidden'>E-BOOKS</h1>
        </div>

        {/* title */}
        <div className='md:flex justify-center item-center hidden'>
          <h1 className='text-3xl font-bold'>E-BOOKS</h1>
        </div>

        {/* login */}
        <div className='md:flex items-center justify-end hidden'>

          <FaInstagram />
          <FaTwitter className='mx-1' />
          <FaFacebookSquare />

          {/* login link /profile icon block */}
          {!token ? <Link
            to='/login'
            className='border border-black rounded px-3 py-2 ms-3 flex items-center hover:bg-black hover:text-white'>
            <FaUser className='me-1' /> Login
          </Link>

            : <div>
              {/* profile icon */}
              <button className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100' onClick={() => setDropDown(!dropdown)}>
                <img
                  width='40px'
                  height='40px'
                  style={{ borderRadius: '50%' }}
                  src={dp == "" ? "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png" : dp.startsWith("https://") ? dp : `${axiosinstance.defaults.baseURL}uploads/${dp}`} alt="profile" />
              </button>

              {/* dropdown menu */}
              {dropdown && <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2 focus:outline-hidden'>
                <Link
                  to={`/profile/${userid}`}
                  className='flex items-center text-gray-600 text-sm px-3 py-2'>
                  <FaGear className='me-1' /> Profile
                </Link>

                <button onClick={handleLogout} className='flex items-center text-gray-600 text-sm px-3 py-2'>
                  <FaPowerOff className='me-1' /> Logout
                </button>
              </div>}
            </div>}

        </div>
      </div>

      {/* Navigation part */}
      <nav className='bg-black w-full p-3 text-white md:flex justify-center items-center'>

        {/* menu and login @ small screen */}
        <div className="flex justify-between items-center text-2xl pb-2 md:pb-0 md:hidden">
          <button onClick={() => setToggle(!toggle)}><FaBars /></button>

          {!token ? <Link
            to='/login'
            className='border border-black rounded px-3 py-2 ms-3 flex items-center hover:bg-black hover:text-white'>
            <FaUser className='me-1' /> Login
          </Link>

            : <div>
              {/* profile icon */}
              <button className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100' onClick={() => setDropDown(!dropdown)}>
                <img
                  width='40px'
                  height='40px'
                  style={{ borderRadius: '50%' }}
                  src={dp == "" ? "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png" : dp.startsWith("https://") ? dp : `${axiosinstance.defaults.baseURL}/uploads/${dp}`} alt="profile" />
              </button>

              {/* dropdown menu */}
              {dropdown && <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2 focus:outline-hidden'>
                <Link
                  to={`/profile/${userid}`}
                  className='flex items-center text-gray-600 text-sm px-3 py-2'>
                  <FaGear className='me-1' /> Profile
                </Link>

                <button onClick={handleLogout} className='flex items-center text-gray-600 text-sm px-3 py-2'>
                  <FaPowerOff className='me-1' /> Logout
                </button>
              </div>}
            </div>}
        </div>

        <ul className={toggle ? 'flex flex-col' : 'md:flex hidden'}>
          <li><Link to={'/'} className='md:mx-4 mt-2 md:mt-0'>HOME</Link></li>
          <li><Link to={'/books'} className='md:mx-4 mt-2 md:mt-0'>BOOKS</Link></li>
          <li><Link to={'/contact'} className='md:mx-4 mt-2 md:mt-0'>CONTACT</Link></li>
        </ul>

      </nav>
    </>
  )
}

export default Header