import React, { useContext, useState } from 'react'
import { FaUser } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { ToastContainer, toast } from 'react-toastify';
import { googleLoginAPI, registerAPI, loginAPI } from '../../services/allapis'
import { FaEyeSlash } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { routeGuardContext } from '../ContexAPI/RouteGuard'

function Auth({ insideRegister }) {

  const [togglePassword, setTogglePassword] = useState(false)
  const navigate = useNavigate()
  const { role, setRole, authorisedUser, setAuthorisedUser } = useContext(routeGuardContext)

  const formik = useFormik({

    initialValues: {
      username: "",
      email: "",
      password: ""
    },

    validationSchema: Yup.object({
      username: insideRegister
        ? Yup.string().min(3, "must be atleast 3 characters").required("username required")
        : Yup.string(),

      email: Yup.string().email("Invalid Email").required("Email required"),

      password: Yup.string().required("password required")
    }),

    onSubmit: async (values, { resetForm }) => {

      console.log(values);

      if (insideRegister) {
        console.log("register api call");
        await handleRegister(values)

      } else {
        console.log("login api call");
        await handleLogin(values)
      }

      resetForm()
    }
  })


  // Register

  const handleRegister = async (userData) => {

    const result = await registerAPI(userData)

    console.log(result);

    if (result.status == 201) {
      toast.success("user received")
      navigate('/login')
    } else {
      toast.error(result.response)
    }

  }


  // Login

  const handleLogin = async (userData) => {

    const result = await loginAPI(userData)

    console.log(result);

    if (result.status == 200) {

      toast.success("login successful")

      sessionStorage.setItem("token", result.data.token)

      sessionStorage.setItem("user", JSON.stringify(result.data.user))

      setRole(result.data.user.role)

      setAuthorisedUser(true)

      setTimeout(() => {

        if (result.data.user.role == "admin") {
          navigate('/admin/dashboard')
          setRole("admin")

        } else {
          navigate('/')
          setRole("user")
        }

      }, 2500)

    } else {
      toast.error(result.response)
    }

  }


  // Google Login

  const handleGoogleLogin = async (credentialResponse) => {

    console.log('inside google login')
    console.log(credentialResponse)

    const { name, email, picture } = jwtDecode(credentialResponse.credential)

    console.log(name, email, picture)

    const result = await googleLoginAPI({
      email,
      username: name,
      password: "googlePassword",
      picture
    })

    console.log(result)

    if (result.status == 200) {

      toast.success("login successful")

      sessionStorage.setItem("token", result.data.token)

      sessionStorage.setItem("user", JSON.stringify(result.data.user))

      setRole(result.data.user.role)

      setAuthorisedUser(true)

      if (result.data.user.role == "admin") {
        navigate('/admin/dashboard')

      } else {
        navigate('/')
      }

    }

  }


  return (
    <>

      <div className="w-full min-h-screen flex justify-center items-center bg-[url(landing.jpg)] bg-cover bg-center text-white">

        <div className="p-10 bg-black">

          <h1 className='text-center font-bold text-3xl'>BOOK STORE</h1>

          <div style={{ width: '400px' }} className='bg-blacktext-white p-5 flex justify-center items-center flex-col my-5'>

            <div className="border mb-5 flex justify-center items-center" style={{ width: '80px', height: '80px', borderRadius: '50%' }}>
              <FaUser className='text-3xl' />
            </div>

            <h1 className='text-2xl'>
              {insideRegister ? "Register" : "Login"}
            </h1>

            <form className='my-5 w-full' onSubmit={formik.handleSubmit}>

              {/* Username */}

              {insideRegister && <>
                <input
                  name='username'
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  type="text"
                  className="bg-white p-2 w-full rounded mt-5 mb-3 text-black"
                  placeholder='Username'
                />

                <div className="mb-3 text-xs text-yellow-400">
                  {formik.errors.username}
                </div>
              </>}


              {/* Email */}

              <input
                name='email'
                value={formik.values.email}
                onChange={formik.handleChange}
                type="text"
                className="bg-white p-2 w-full rounded mt-5 mb-3 text-black"
                placeholder='E Mail'
              />

              <div className="mb-3 text-xs text-yellow-400">
                {formik.errors.email}
              </div>


              {/* Password */}

              <div className="flex items-center">

                <input
                  name='password'
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  className="bg-white p-2 w-full rounded mt-5 mb-3 text-black"
                  placeholder='Password'
                  type={togglePassword ? "text" : "password"}
                />

                {togglePassword ?

                  <FaEyeSlash
                    onClick={() => setTogglePassword(!togglePassword)}
                    className='text-gray-500 cursor-pointer'
                    style={{ marginTop: '10px', marginLeft: '-30px' }}
                  />

                  :

                  <FaEye
                    onClick={() => setTogglePassword(!togglePassword)}
                    className='text-gray-500 cursor-pointer'
                    style={{ marginTop: '10px', marginLeft: '-30px' }}
                  />

                }

              </div>

              <div className="mb-3 text-xs text-yellow-400">
                {formik.errors.password}
              </div>


              {/* Forget password */}

              <div className="flex justify-between mb-5">

                <p className='text-xs text-white-500'>
                  Never share your password with others
                </p>

                {!insideRegister &&
                  <button className='text-xs underline'>
                    Forget password
                  </button>
                }

              </div>


              {/* Login / Register button */}

              <div className="text-center">

                {insideRegister ?

                  <button type='submit' className='bg-green-700 p-2 w-full rounded'>
                    Register
                  </button>

                  :

                  <button type='submit' className='bg-green-700 p-2 w-full rounded'>
                    Login
                  </button>

                }

              </div>


              {/* Google Authentication */}

              {!insideRegister &&

                <div className='my-5 text-center'>

                  <p>------------------or------------------</p>

                  <div className="mt-2 flex justify-center items-center w-full">

                    <GoogleLogin
                      onSuccess={credentialResponse => {
                        handleGoogleLogin(credentialResponse);
                      }}
                      onError={() => {
                        console.log('Login Failed');
                      }}
                    />

                  </div>

                </div>
              }


              {/* New / Existing user */}

              <div className="my-5 text-center">

                {insideRegister ?

                  <p className='text-blue-500'>
                    Existing user ?
                    <Link to={'/login'} className='underline ms-5'>
                      Login
                    </Link>
                  </p>

                  :

                  <p className='text-blue-500'>
                    New User?
                    <Link to={'/register'} className='underline ms-5'>
                      Register
                    </Link>
                  </p>

                }

              </div>

            </form>

          </div>

        </div>

        <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      </div>

    </>
  )
}

export default Auth