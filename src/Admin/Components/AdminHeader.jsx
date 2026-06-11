import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function AdminHeader() {
    const navigate = useNavigate()

      const handleLogout = () => {
  sessionStorage.clear()

  // optional
  localStorage.clear()

  navigate("/login")
}
  return (
    <>
   <div className='flex justify-between items-center p-3md:px-20 ' >
    <div className='flex items-center'  >
       <img width={"80px"} src="https://th.bing.com/th/id/OIP.EnU0rxp9lyXfj398aJDOsgHaHa?w=216&h=216&c=7&r=0&o=7&pid=1.7&rm=3" alt="" />
                   <h1 className='text-2xl font-bold md:hidden' >HOTEL MANAGEMENT</h1>
                    <button onClick={handleLogout} type='button' className='border border-black rounded px-3 py-3 ms-2 hover:bg-black hover:text-white'  > LogOut </button>
    </div>
   </div>
   </>
  )
}

export default AdminHeader