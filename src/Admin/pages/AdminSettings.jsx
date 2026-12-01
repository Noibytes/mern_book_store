import React, { useState, useEffect } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { FaPen } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import axiosInstance from '../../../api/axiosInstance'
import { updateAdminAPI } from '../../../services/allapis'

function AdminSettings() {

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

            console.log("Admin details:", user)

            setUserDetails({
                username: user.username || user.userName || user.name || "",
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

        if (sessionStorage.getItem("user")) {

            const user = JSON.parse(sessionStorage.getItem("user"))

            setUserDetails({
                username: user.username || user.userName || user.name || "",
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
    }

    // updateAdmin
    const handleUpdateAdmin = async () => {

        const { username, password, cPassword, profilepic, bio, role, id } = userDetails

        if (!username || !password || !cPassword || !bio) {
            toast.info("Please complete missing fields")
        }
        else if (password !== cPassword) {
            setPswdType(false)
            toast.info("Password and confirm password must be same")
        }
        else if (!imgFileType) {
            toast.info("Please select a valid image")
        }
        else {

            const reqBody = new FormData()

            for (let key in userDetails) {
                if (key != "profilepic") {
                    reqBody.append(key, userDetails[key])
                }
                else {
                    preview
                        ? reqBody.append("profilepic", profilepic)
                        : reqBody.append("profilepic", existingPicture)
                }
            }

            try {

                const result = await updateAdminAPI(id, reqBody)

                console.log(result)

                if (result?.status == 200) {

                    toast.success("Admin profile updated")

                    setTimeout(() => {
                        sessionStorage.clear()
                        navigate('/login')
                    }, 2500)

                }
                else {
                    toast.error("Admin profile update failed")
                }

            }
            catch (err) {
                console.log(err)
                toast.error("Admin profile update failed")
            }
        }
    }

    return (
        <>
            <AdminHeader />

            <div className='md:grid grid-cols-5 gap-2'>

                <div className="col-span-1">
                    <AdminSidebar />
                </div>

                <div className="col-span-4 p-10">

                    <h1 className='text-3xl font-bold text-center mb-10'>Settings</h1>

                    <div className='md:grid grid-cols-2 items-center'>

                        <div>

                            <h2 className='text-xl mb-5 font-bold'>Welcome, Admin 👋</h2>

                            <p className='text-justify'>
                                This is your personal administration space where you can manage your account details,
                                system preferences, and platform roles with ease. From here, you can update essential
                                information such as your username, password, contact details, and notification preferences.
                            </p>

                            <h4 className='text-lg my-5 font-medium'>
                                🛠️ What You Can Manage in This Section:
                            </h4>

                            <ul>
                                <li>✏️ Update personal details (name, email, role, profile picture)</li>
                                <li>🔒 Change or reset your password</li>
                                <li>📢 Configure notification and alert preferences</li>
                                <li>👥 Manage permissions based on assigned access level</li>
                                <li>⚙️ Customize dashboard visibility and layout</li>
                            </ul>

                            <p className='my-5 text-justify'>
                                Your profile settings help ensure your administrative tools work the way you need them to
                                securely, efficiently, and with complete control. 🚀
                            </p>

                        </div>

                        <div>

                            {/* profile picture */}

                            <label htmlFor="userProfile" className="relative cursor-pointer flex justify-center">

                                <input
                                    onChange={e => handleImageUpload(e)}
                                    type="file"
                                    id='userProfile'
                                    hidden
                                    accept="image/*"
                                />

                                <img
                                    style={{ width: '100px', height: '100px', borderRadius: '50%' }}
                                    className='border border-gray-300'
                                    src={
                                        preview
                                            ? preview
                                            : existingPicture == ""
                                                ? "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"
                                                : existingPicture.startsWith("https://lh3.googleusercontent.com/")
                                                    ? existingPicture
                                                    : `${axiosInstance.defaults.baseURL}uploads/${existingPicture}`
                                    }
                                    alt="user"
                                />

                                <span className="absolute bottom-0 bg-black text-white p-2 rounded-full">
                                    <FaPen />
                                </span>

                            </label>

                            {!imgFileType &&
                                <div className="mt-5 text-yellow-500 text-sm text-center">
                                    Only accept image file
                                </div>
                            }

                            {/* username */}

                            <div className="mt-10 mb-3 w-full px-5">

                                <input
                                    value={userDetails.username}
                                    onChange={e => setUserDetails({ ...userDetails, username: e.target.value })}
                                    type="text"
                                    placeholder='Username'
                                    className='w-full border border-gray-300 rounded p-2'
                                />

                            </div>

                            {/* new password */}

                            <div className="mb-3 w-full px-5">

                                <input
                                    value={userDetails.password}
                                    onChange={e => {
                                        setUserDetails({ ...userDetails, password: e.target.value })
                                        setPswdType(e.target.value == userDetails.cPassword)
                                    }}
                                    type="password"
                                    placeholder='New Password'
                                    className='w-full border border-gray-300 rounded p-2'
                                />

                            </div>

                            {/* confirm password */}

                            <div className="mb-3 w-full px-5">

                                <input
                                    value={userDetails.cPassword}
                                    onChange={e => checkPswdMatch(e.target.value)}
                                    type="password"
                                    placeholder='Confirm Password'
                                    className='w-full border border-gray-300 rounded p-2'
                                />

                            </div>

                            {!pswdType &&
                                <div className='mb-3 text-yellow-500 text-sm px-5'>
                                    Password and confirm password must be same
                                </div>
                            }

                            {/* bio */}

                            <div className="mb-3 w-full px-5">

                                <input
                                    type="text"
                                    value={userDetails.bio}
                                    onChange={e => setUserDetails({ ...userDetails, bio: e.target.value })}
                                    placeholder='Bio'
                                    className='w-full border border-gray-300 rounded p-2'
                                />

                            </div>

                            {/* reset & update button */}

                            <div className="flex justify-end w-full px-5 mt-5">

                                <button
                                    onClick={handleResetForm}
                                    className="bg-yellow-600 text-white py-2 px-3 rounded"
                                >
                                    RESET
                                </button>

                                <button
                                    onClick={handleUpdateAdmin}
                                    className="bg-green-600 text-white py-2 px-3 rounded ms-5"
                                >
                                    UPDATE
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <ToastContainer position="top-right" autoClose={3000} theme="colored" />

        </>
    )
}

export default AdminSettings