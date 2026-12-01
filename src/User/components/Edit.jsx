
import React, { useEffect, useState } from 'react'
import { FaPen } from 'react-icons/fa'
import { FaX } from 'react-icons/fa6'
import axiosinstance from '../../../api/axiosInstance'
import { ToastContainer, toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { updateUserAPI } from '../../../services/allapis'

function Edit() {

  const [offCanvas, setOffCanvas] = useState(false)

  const [userDetails, setUserDetails] = useState({
    username: "", password: "", cPassword: "", profilepic: "", bio: "", role: "", id: ""
  })

  const [existingPicture, setExistingPicture] = useState("")
  const [preview, setPreview] = useState("")
  const [imgFileType, setImgFileType] = useState(true)
  const [pswdType, setPswdType] = useState(true)

  const navigate = useNavigate()

  useEffect(() => {
    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))

      setUserDetails({
        username: user.username || "",
        password: "",
        cPassword: "",
        profilepic: "",
        bio: user.bio || "",
        role: user.role || "",
        id: user._id || ""
      })

      setExistingPicture(user.profilepic || "")
    }
  }, [])

  // passwordMatch
  const checkPswdMatch = (data) => {
    setUserDetails({ ...userDetails, cPassword: data })

    userDetails.password == data ? setPswdType(true) : setPswdType(false)
  }

  // fileupload
  const handleImageUpload = (e) => {
    const imgFile = e.target.files[0]

    if (imgFile && imgFile.type.startsWith('image/')) {
      setUserDetails({ ...userDetails, profilepic: imgFile })

      const url = URL.createObjectURL(imgFile)
      setPreview(url)
      setImgFileType(true)
    } else {
      setImgFileType(false)
      setPreview("")
    }
  }

  // reset form
  const handleResetForm = () => {
    const user = JSON.parse(sessionStorage.getItem("user"))

    setUserDetails({
      username: user.username || "",
      password: "",
      cPassword: "",
      profilepic: "",
      bio: user.bio || "",
      role: user.role || "",
      id: user._id || ""
    })

    setExistingPicture(user.profilepic || "")
    setPreview("")
    setImgFileType(true)
    setPswdType(true)
  }

  // updateprofile
  const handleUpdateProfile = async () => {
    const { username, password, cPassword, profilepic, bio, role, id } = userDetails

    if (!username || !password || !cPassword || !bio) {
      toast.info("please complete missing fields")
    } else if (password !== cPassword) {
      setPswdType(false)
      toast.info("password and confirm password must be same")
    } else if (!imgFileType) {
      toast.info("please select a valid image")
    } else {

      const reqBody = new FormData()

      for (let key in userDetails) {
        if (key != "profilepic") {
          reqBody.append(key, userDetails[key])
        } else {
          preview
            ? reqBody.append("profilepic", profilepic)
            : reqBody.append("profilepic", existingPicture)
        }
      }

      // api call
      const result = await updateUserAPI(id, reqBody)

      console.log(result)

      if (result?.status == 200) {
        toast.success("profile updated")

        setTimeout(() => {
          sessionStorage.clear()
          navigate('/login')
        }, 2500)
      } else {
        toast.error("profile update failed")
      }
    }
  }

  return (
    <div>

      {/* button */}
      <button
        type="button"
        onClick={() => setOffCanvas(true)}
        className='bg-black text-white p-2 flex items-center rounded border hover:bg-white hover:text-black'
      >
        <FaPen className="me-2" />
        Edit
      </button>

      {/* offcanvas */}
      {offCanvas && <div>

        <div className='fixed inset-0 bg-gray-500/75 w-full h-full'></div>

        <div className='bg-white h-full w-90 z-50 fixed top-0 left-0'>

          {/* head */}
          <div className='bg-black text-white px-3 py-4 flex justify-between text-2xl'>
            <h1>Update user profile</h1>
            <FaX onClick={() => setOffCanvas(false)} />
          </div>

          {/* body */}
          <div className='flex justify-center items-center flex-col my-5'>

            <label htmlFor="userProfile" className="relative cursor-pointer">

              <input
                onChange={e => handleImageUpload(e)}
                type="file"
                id='userProfile'
                hidden
                accept="image/*"
              />

              {
                existingPicture == "" ?

                  <img
                    src={preview ? preview : "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"}
                    alt="user"
                    style={{ width: '100px', height: '100px', borderRadius: '50%' }}
                    className='border border-gray-300'
                  />

                  :

                  existingPicture.startsWith("https://lh3.googleusercontent.com/") ?

                    <img
                      style={{ width: '100px', height: '100px', borderRadius: '50%' }}
                      className='border border-gray-300'
                      src={preview ? preview : existingPicture}
                      alt="user"
                    />

                    :

                    <img
                      style={{ width: '100px', height: '100px', borderRadius: '50%' }}
                      className='border border-gray-300'
                      src={preview ? preview : `${axiosinstance.defaults.baseURL}uploads/${existingPicture}`}
                      alt="user"
                    />
              }

              <span className="absolute bottom-0 right-0 bg-black text-white p-2 rounded-full">
                <FaPen />
              </span>

            </label>

            {!imgFileType &&
              <div className='mt-5 text-yellow-500 text-sm'>
                Only accept image file
              </div>
            }

            {/* username */}
            <div className='mt-10 mb-3 w-full px-5'>
              <input
                value={userDetails.username}
                onChange={e => setUserDetails({ ...userDetails, username: e.target.value })}
                type="text"
                placeholder='username'
                className='w-full border border-gray-300 rounded p-2'
              />
            </div>

            {/* new password */}
            <div className='mb-3 w-full px-5'>
              <input
                type="password"
                value={userDetails.password}
                onChange={e => {
                  setUserDetails({ ...userDetails, password: e.target.value })
                  setPswdType(e.target.value == userDetails.cPassword)
                }}
                placeholder='new password'
                className='w-full border border-gray-300 rounded p-2'
              />
            </div>

            {/* confirm password */}
            <div className='mb-3 w-full px-5'>
              <input
                type="password"
                value={userDetails.cPassword}
                onChange={e => checkPswdMatch(e.target.value)}
                placeholder='confirm password'
                className='w-full border border-gray-300 rounded p-2'
              />
            </div>

            {!pswdType &&
              <div className='mb-3 text-yellow-500 text-sm'>
                password and confirm password must be same
              </div>
            }

            {/* bio */}
            <div className='mb-3 w-full px-5'>
              <input
                type="text"
                value={userDetails.bio}
                onChange={e => setUserDetails({ ...userDetails, bio: e.target.value })}
                placeholder='bio'
                className='w-full border border-gray-300 rounded p-2'
              />
            </div>

            {/* reset & update button */}
            <div className='flex justify-end w-full px-5 mt-5'>

              <button
                type="button"
                className='bg-yellow-600 text-white py-2 px-3 rounded'
                onClick={handleResetForm}
              >
                RESET
              </button>

              <button
                type="button"
                className='bg-green-600 text-white py-2 px-3 rounded ms-5'
                onClick={handleUpdateProfile}
              >
                UPDATE
              </button>

            </div>

          </div>
        </div>
      </div>}

      {/* toast */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

    </div>
  )
}

export default Edit
