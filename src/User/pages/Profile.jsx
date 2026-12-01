
import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import { FaCircleCheck } from 'react-icons/fa6'
import UploadBookStatus from "../components/UploadBooksStatus"
import BookStatus from "../components/BookStatus"
import PurchaseBookStatus from "../components/PurchaseBookStatus"
import Edit from '../components/Edit'
import axiosInstance from '../../../api/axiosInstance'

function Profile() {
  const[tab,setTab]=useState(1)
  const[username,setUsername]=useState("")
  const[bio,setBio]=useState("")
  const[dp,setDp]=useState("")
  const[userid,setUserid]=useState("")

  useEffect(() => {
      if (sessionStorage.getItem("user")) {
          const user = JSON.parse(sessionStorage.getItem("user"));
          setDp(user.profilepic)
          setUserid(user._id)
          setUsername(user.username)
          setBio(user.bio)
      }
  }, []);

  return (
    <>
   
  <Header/>
  <div style={{height:'200px'}} className='bg-black'></div>
  <div style={{width:'230px',height:'230px',borderRadius:'50%',marginTop:'-130px',marginLeft:'70px'}} className='bg-white p-3'>
    <img style={{width:'200px',height:'200px',borderRadius:'50%'}} src={dp==""?"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png":dp.startsWith("https://lh3.googleusercontent.com/")?dp:`${axiosInstance.defaults.baseURL}uploads/${dp}`} alt="user" />
  </div>
  <div className='md:flex justify-between px-20 mt-5'>
    <div className='flex items-center'>
      <h1 className='font-black md:text-3xl text-2xl'>{username}</h1>
      <FaCircleCheck className='text-blue-400 ms-3'/>
    </div>
    <Edit/>
  </div>
  <p className='text-xl font-bold px-20 mt-5'>✨ bio</p>
  <p className='text-justify md:px-20 px-5 my-5'>
    This is your personal space where you can manage your account, explore your reading activity, track your orders, and save books you love. Whether you're building a wishlist, discovering new arrivals, or reviewing your recent purchases, this page keeps everything organized and easy to access. Your reading journey continues here — enjoy exploring, discovering, and collecting stories that inspire you.
  </p>

  <div className='md:px-40'>

    <div className='flex justify-center items-center my-8 front-mediyum text-lg'>
      
<p onClick={() => setTab(1)} className={tab == 1 ? 'p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}>Uploaded Book</p>

<p onClick={() => setTab(2)} className={tab == 2 ? 'p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}>Uploaded Book Status</p>

<p onClick={() => setTab(3)} className={tab == 3 ? 'p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}>Purchase History</p>

</div>

{/* tab contents */}

{ tab==1 &&
<div><UploadBookStatus/></div>
}

{ tab==2 &&
<div><BookStatus/></div>
}

{ tab==3 &&
<div><PurchaseBookStatus/></div>
}

  </div>

    </>
  )
}

export default Profile
