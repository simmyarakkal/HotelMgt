import React, { useContext, useEffect, useState } from 'react'

 import { MdOutlineDashboard } from "react-icons/md";
 import { LiaHotelSolid } from "react-icons/lia";
import { CiSettings } from "react-icons/ci";
import { adminUpdateContext } from '../../common/ContextAPI/ContextShare';
import { Link } from 'react-router-dom';
 

 
function AdminSidebar() {
   const [profileImage,setProfileImage]=useState("")
       const [username,setUsername]=useState("")
  const{adminEditResponse}=useContext(adminUpdateContext)

       useEffect(()=>
      {if(sessionStorage.getItem("token"))
{ 
const user = JSON.parse(sessionStorage.getItem("existingUser"))
console.log( user );
 console.log('aa '+user?.profImg)
 setUsername( user?.username )
setProfileImage(user?.profImg)
}

      },[adminEditResponse])
  return (
       <>
     <div className='bg-blue-100 md:min-h-screen h-fie md:flex text-center flex-col  py-10' >
<div className='flex justify-center' >
    <img width={"100px"} height={"100px"} style={{borderRadius:"50%"}}  
    src={profileImage==""?"https://as1.ftcdn.net/v2/jpg/03/39/45/96/1000_F_339459697_XAFacNQmwnvJRqe1Fe9VOptPWMUxlZP8.jpg":`${serverURL}/uploadImg/${profileImage}`}
    alt="" />
</div>
<h1 className='mt-3' >{username}</h1>
<div className='md:text-left mx-auto mt-5' >
<div className='mt-5' >
<Link  to={"/admin-dasboard"} className='flex' ><MdOutlineDashboard className='mt-1 me-1' /> Dashboard</Link>
<Link  to={"/admin-hotels"} className='flex' > <LiaHotelSolid  className='mt-1 me-1' />Hotels</Link>
<Link  to={"/admin-booking"} className='flex' > <LiaHotelSolid  className='mt-1 me-1' />Hotels Bookings</Link>
</div>
</div>
   </div>
   </>
  )
}

export default AdminSidebar