import React, { useState } from 'react'
import { CgLockUnlock, CgProfile } from "react-icons/cg";
import { IoEyeOff } from "react-icons/io5";
import { MdRemoveRedEye } from "react-icons/md";
import { Link, useNavigate } from 'react-router-dom';
import { FaHome } from "react-icons/fa";
import { googleLoginAPI, loginAPI, registerAPI } from '../Service/allAPI';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { useContext } from 'react';
import { userAuthContext } from '../ContextAPI/AuthContext';
function Auth({ register }) {
  const [showPassword, setshowPassword] = useState(true)
  const [userData, setUserData] = useState({ username: "", email: "", password: "", address: "", phoneno: "" })
      const{role,authorisedUser,setAuthorisedUser,setRole}=useContext(userAuthContext)
  const navigate = useNavigate()
  const handleReset = () => {
    setUserData({ username: "", email: "", password: "", address: "", phone: "" })
  }
  const handleRegister = async () => {
    const { username, email, password, address, phoneno } = userData;
    if (!username || !email || !password || !phoneno) {
      toast.warning('Enter all details');
    }
    else {//netstat -an | grep 27017

      try {
        const result = await registerAPI(userData)
        console.log(result.status)
        if (result.status == 200) {

          toast.success("Registered Successfully")
          //handleReset();

          navigate("/")

        }
        else if (result.status == 401) {
          toast.warning("Already registered")
          navigate("/login")
        }
        else {
          toast.error('Something went wrong')
        }
      }
      catch (err) {
        toast.error('Something went worng! ' + err)
      }
    }
  }
  const handleLogin = async () => {
    const { email, password } = userData
    if (!email || !password) { toast.info(`Fill Details Completely`) }
    else {
      try {
        const result = await loginAPI(userData)
        if (result.status == 200) {
          //navigate("/profile")
          //  handleReset()

//////////////
  setAuthorisedUser(true)
         
                     setRole(result.data.user.role )
                    sessionStorage.setItem("existingUser", JSON.stringify(result.data.user))
                    console.log(result.data)
                    sessionStorage.setItem("token", result.data.token)
/////////

          toast.success(`Login Successfully`)
       
          if (result.data.user.role == "admin") {
          
            navigate("/admin-dasboard")
          }
          else {
            navigate("/")
          }
        } else if (result.status == 401) {

          toast.warning(result.response.data)
        } else {
          toast.error('Something went wrong')
        }
      }

      catch (error) { toast.error(error) }
    }
  }
  const handleGoogleLogin = async (credentialResponse) => {
    const details = jwtDecode(credentialResponse.credential)
    try {
      const result = await googleLoginAPI({ username: details?.name, email: details?.email, password: "googlepassword", profImg: details?.picture, role: "googleuser" })
      if (result.status == 200) {
        console.log(result);
        // if (result.data.user.role == "admin") {
        //     navigate("/admin-dasboard")
        // }
        // else {
        navigate("/")
        // }
        //  handleReset()
        toast.success(`Login Successfully`)
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.user))
        console.log(result.data)
        sessionStorage.setItem("token", result.data.token)

      } else if (result.status == 401) {

        toast.warning(result.response.data)
      } else {
        toast.error('Something went wrong')
      }
    }

    catch (error) { toast.error(error) }

    console.log(details)
  }
  return (
    <>
      <div
        className="min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
 
        {/* Login Card */}
        <div className="relative bg-white p-8 rounded-xl shadow-xl w-96">
       <h1 className='text-3xl font-bold text-center'>
          <Link to="/" >    <FaHome /> </Link>  
        </h1>
          {register ? <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Register to BlueStay</h2> : <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">Login  to BlueStay </h2>
          }

          {/* Email */}
          {register && <div className="mb-4">
            <label className="block text-gray-600 mb-1">UserName <span className="text-red-600">*</span> </label>
            <input
              type="username"
              placeholder="Enter your username" value={userData.username} onChange={(e) => setUserData({ ...userData, username: e.target.value })}
              className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>
          }
          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-1">Email<span className="text-red-600">*</span></label>
            <input
              type="text"
              placeholder="Enter your email" value={userData.email} onChange={(e) => setUserData({ ...userData, email: e.target.value })}
              className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-1">Password<span className="text-red-600">*</span></label>
            <input
              type={showPassword ? "password" : "text"} value={userData.password} onChange={(e) => setUserData({ ...userData, password: e.target.value })}
              placeholder="Enter your password"
              className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {
              showPassword ?
                <IoEyeOff onClick={() => setshowPassword(false)} style={{ marginLeft: "280px", marginTop: "-32px" }} className='text-gray-500 cursor-pointer text-2xl' /> :
                <MdRemoveRedEye onClick={() => setshowPassword(true)} style={{ marginLeft: "280px", marginTop: "-32px" }} className='text-gray-500 cursor-pointer text-2xl' />
            }
          </div>  {/* phone */}
          {register &&

            <div className="mb-4">
              <label className="block text-gray-600 mb-1">phone<span className="text-red-600">*</span></label>
              <input
                type="text"
                placeholder="Enter your email" value={userData.phoneno} onChange={(e) => setUserData({ ...userData, phoneno: e.target.value })}
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>
          }{register &&

            <div className="mb-4">
              <label className="block text-gray-600 mb-1">Address</label>
              <textarea rows={3}
                type="text"
                placeholder="Enter your address" value={userData.address} onChange={(e) => setUserData({ ...userData, address: e.target.value })}
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>}
          <div className="flex flex-col items-center gap-3 w-full">
            {register ? <button type='button' onClick={handleRegister} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Register
            </button>
              :
              <>
                <button type='button' onClick={handleLogin} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                  Login
                </button>
                <GoogleLogin className="w-full flex justify-center"
                  onSuccess={credentialResponse => {
                    console.log(credentialResponse);
                    handleGoogleLogin(credentialResponse)
                  }}
                  onError={() => {
                    console.log('Login Failed');
                  }}
                />
              </>
            }
          </div>
          <div className='mb-4' >
            {register ? <p>Are you already a user? <Link to={"/login"} className='text-orange-300' >Login</Link>  </p>
              :
              <p>Are you a New User? <Link to={"/register"} className='text-orange-300' >Register</Link>  </p>


            }
          </div>
        </div>

      </div>

    </>
  );

}

export default Auth