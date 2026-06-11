import React, { useEffect } from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { serverURL } from "../Service/serverURL";

const Header = () => {
  const navigate = useNavigate()
   const [dropdownStatus, setDropdownStatus] = useState(false)
    const [token, setToken] = useState("")
    const [role, setRole] = useState("")
    const [uname, setuname] = useState("{}")
     const [existingProfile,setexistingProfile]=useState("")
     const handleLogout = () => {
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    setuname("{}")
    setToken("")
    navigate("/login")
  }
    useEffect(() => {
        if (sessionStorage.getItem("token")) {
            const tok = sessionStorage.getItem("token")
            setToken(tok)
            const user=JSON.parse( sessionStorage.getItem("existingUser"))
            setuname(user.username)            
setexistingProfile(user?.profImg)
setRole(user?.role)

        }
    },[])
  return (
    <header className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */} <img width={"50px"} src="https://th.bing.com/th/id/OIP.EnU0rxp9lyXfj398aJDOsgHaHa?w=216&h=216&c=7&r=0&o=7&pid=1.7&rm=3" alt="" />
        
        <h1 className="text-2xl font-bold cursor-pointer">
          BlueStay
        </h1>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link to='/'  className="hover:text-blue-200">Home</Link>
          <Link to='/about'  className="hover:text-blue-200">About</Link>
          <Link to='/all-hotel'  className="hover:text-blue-200">Hotels</Link>
          <Link to='/history'  className="hover:text-blue-200">Bookings</Link>
          <Link to='/contact'  className="hover:text-blue-200">Contact</Link>
        
        </nav>

        {/* Buttons */}
        {/* <div className="space-x-3">
          <button className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-100">
          <Link to="/login" >   Login</Link>
          </button>

          <button className="bg-blue-800 px-4 py-2 rounded hover:bg-blue-900">
                   <Link to="/register" > 
            Sign Up
            </Link>
          </button>
        </div> */}
        {
          token ? (
            <div className="relative">

  {/* User Info */}
  <div 
    className="flex items-center gap-2 cursor-pointer"
    onClick={() => setDropdownStatus(!dropdownStatus)}
  >
    <img
      src={
        existingProfile == ""
          ? "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          : role == "googleuser"? `${existingProfile}`:`${serverURL}/uploadImg/${existingProfile}`
      }
      alt="user"
      className="w-10 h-10 rounded-full border"
    />
    <span>{uname}</span>
  </div>

  {/* Dropdown */}
  {
    dropdownStatus && (
      <div className="absolute right-0 mt-3 w-40 bg-white text-black rounded-lg shadow-lg z-50 border">

        <p
          onClick={() => {
            navigate("/history")
            setDropdownStatus(false)
          }}
          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
        >
          History
        </p>

        <p
          onClick={() => {
            handleLogout()
            setDropdownStatus(false)
          }}
          className="px-4 py-2 hover:bg-red-100 text-red-500 cursor-pointer"
        >
          Logout
        </p>

      </div>
    )
  }

</div>
          ) : (
            <div className="space-x-3">
              <button className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-100">
                <Link to="/login">Login</Link>
              </button>

              <button className="bg-blue-800 px-4 py-2 rounded hover:bg-blue-900">
                <Link to="/register">Sign Up</Link>
              </button>
            </div>
          )
        }
      </div>
    </header>
  );
};

export default Header;