import React, { useEffect, useState } from 'react'
import AdminSidebar from '../Components/AdminSidebar'
import AdminHeader from '../Components/AdminHeader'
import { getAllAdminHotelsAPI, getAllUsesAPI } from '../../common/Service/allAPI'
import { FaUsersBetweenLines } from "react-icons/fa6";
import { LiaHotelSolid } from "react-icons/lia";

function AdminDashboard() {
   const [allHotels, setAllHotels] = useState([])
  const [allUsers, setAllUsers] = useState([])
    const [token, setToken] = useState("")
  const getAllHotels = async () => {
  
      if (token) {
        try {
  
          const reqHeader = {
            "Authorization": `Bearer ${token}`
          }
  
          const result = await getAllAdminHotelsAPI(reqHeader)
          console.log(result);
          if (result.status == 200)
            console.log(result.data);
            setAllHotels(result.data)
        }
        catch (error) {
          console.log(error)
        }
      }
    }
    
    const getAllUsers = async () => {
  
      if (token) {
        try {
  
          const reqHeader = {
            "Authorization": `Bearer ${token}`
          }
  
          const result = await getAllUsesAPI(reqHeader)
          console.log(result);
          if (result.status == 200)
            setAllUsers(result.data)
        }
        catch (error) {
          console.log(error)
        }
      }
    }
    // Run only once
    useEffect(() => {
      const storedToken = sessionStorage.getItem("token")
  console.log('storedToken'+storedToken);
      if (storedToken) {
        setToken(storedToken)
      }
    }, [])
  
    // Run when token is ready
    useEffect(() => {
      if (token) {
        getAllHotels()
        getAllUsers()
      }
    }, [token])
  return (
    <>
     <AdminHeader />
      <div className='md:grid grid-cols-5 gap-2' >
        <div className='col-span-1' >
          <AdminSidebar />
        </div>
        <div className='col-span-4 p-10' >
          <div className='md:grid grid-cols-3'  >
            <div className='md:px-5 my-5 md:my-0'  >
              <div className='bg-blue-900 p-4 flex items-center text-2xl rouded text-white' >
           <LiaHotelSolid />
                <div className='flex ms-2' >
                  <h3>Total No:of Hotels</h3>
                  <span className='ms-3' >{allHotels?.length}</span>
                </div>
              </div>
            </div>
            <div className='md:px-5 my-5 md:my-0' >
              <div className='bg-green-900 p-4 flex items-center text-2xl rounded text-white' >
            <FaUsersBetweenLines />
                <div className='flex ms-2' >
                  <h3>Total No:of Users :</h3>
                  <span className='ms-3' >{allUsers?.length}</span>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminDashboard