import React from 'react'
import { FaPowerOff } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { routeGuardContext } from '../../ContexAPI/RouteGuard'
import { useContext } from 'react'


function AdminHeader() {
      const { role, setRole, authorisedUser, setAuthorisedUser } = useContext(routeGuardContext)
      const navigate=useNavigate()

      const logout=()=>{
        sessionStorage.clear()
        setAuthorisedUser(false)
        navigate('/')
      }
  
  return (
    <>
     {/* header top */}
<div className="flex justify-between items-center p-3 md:px-20">
  {/* logo */}
  <div className="flex items-center">
    <img width={'50px'} height={'50px'} src="https://pngimg.com/uploads/book/book_PNG2107.png" alt="logo" />
    <h1 className="text-2xl font-bold ms-2 ">BOOKSTORE </h1>
  </div>
  {/* logout */}
  <button  onClick={logout} 
  className='flex items-center px-3 py-2 bg-black text-white rounded border border-black hover:bg-white hover:text-black'>Logout <FaPowerOff className='ms-2'/></button>
</div>
{/* header marquee */}
<div className="w-full p-3 bg-black text-white">
  <marquee >Welcome Admin, Your all set to manage and monitor the system. Let's get into work!!!</marquee>
</div>
      
    </>
  )
}

export default AdminHeader
