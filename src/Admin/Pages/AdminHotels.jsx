import React, { useEffect, useState } from 'react'
import { activateHotelAPI, addHotelAPI, getAllAdminHotelsAPI, getAllUsesAPI, inActivateHotelAPI } from '../../common/Service/allAPI'
import AdminSidebar from '../Components/AdminSidebar'
import AdminHeader from '../Components/AdminHeader'
import { serverURL } from '../../common/Service/serverURL'
import { IoClose } from "react-icons/io5";
import { toast } from 'react-toastify'

function AdminHotels() {
  const [hotelListStaus, setHotelListStaus] = useState(true)
  const [userListStaus, setUserListStaus] = useState(false)
  const [token, setToken] = useState("")
  const [existingProfile, setexistingProfile] = useState("")
  const [allHotels, setAllHotels] = useState([])
  const [allUsers, setAllUsers] = useState([])
  const [modalstatus, setModalstatus] = useState(false)
  const [hotelDetails, setHotelDetails] = useState({
    name: "", imageURL: "", district: "", state: "", country: "", description: "", features: "", uploadImages: [], address: "",phone:"",email:""
  })
  const [preview, setPreview] = useState("")
  const [previewList, setPreviewList] = useState([])
  const handleUploadHotelImage = (e) => {
    const fileArray = hotelDetails.uploadImages
    fileArray.push(e.target.files[0])
    setHotelDetails({ ...hotelDetails, uploadImages: fileArray })

    const url = URL.createObjectURL(e.target.files[0])
    setPreview(url)

    const bookIageArray = previewList
    bookIageArray.push(url)
    setPreviewList(bookIageArray)
    console.log('iii ' + bookIageArray)
  }

  const handleReset = () => {
    setHotelDetails({
      name: "", imageURL: "", district: "", state: "", country: "", description: "", features: "", uploadImages: [], address: ""
      , phone: "", email: ""
    }
    )
    setPreview("")
    setPreviewList([])
  }
  const hadleAddHotel = async () => {
    const {
      name, imageURL, district, state, country, description, features, uploadImages, address, phone, email

    } = hotelDetails
    if (!name || !imageURL || !address || !district || !country || !description || !features || uploadImages.length == 0 || !phone || !email
    ) {
      alert(`Fill all details `)
    }
    else {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const reqBody = new FormData()
      //reqBody.append("title",title)
      for (let key in hotelDetails) {
        if (key != "uploadImages") {
          reqBody.append(key, hotelDetails[key])
        }
        else {
          hotelDetails.uploadImages.forEach(img => {
            
            reqBody.append("uploadImages", img)
          })
        }
      }
      try {
        const result = await addHotelAPI(reqBody, reqHeader)
        console.log(result);
        if (result.status == 200) {
          toast.success(`Hotel added Sucessfully!!`)
          handleReset();
          setModalstatus(false)
          getAllHotels()
        }
        else if (result.status == 401) {
          toast.warning(result.response.data)
        }
        else {
          toast.error('Something went wrong')
        }
      }
      catch (error) {
        console.log(error)
      }
    }
  }

  const activateHotel = async (id) => {


    try {

      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      const result = await activateHotelAPI(id, reqHeader)
      console.log(result);
      if (result.status == 200)
        getAllHotels()
    }
    catch (error) {
      console.log(error)
    }

  }
  const inActivateHotel = async (id) => {


    try {

      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      const result = await inActivateHotelAPI(id, reqHeader)
      console.log(result);
      if (result.status == 200)
        getAllHotels()
    }
    catch (error) {
      console.log(error)
    }

  }
  const getAllHotels = async () => {

    if (token) {
      try {

        const reqHeader = {
          "Authorization": `Bearer ${token}`
        }

        const result = await getAllAdminHotelsAPI(reqHeader)
        console.log(result);
        if (result.status == 200)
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
    console.log('ttttt    ' + storedToken)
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
    <> <AdminHeader />
      <div className='md:grid grid-cols-5 gap-2' >
        <div className='col-span-1' >
          <AdminSidebar />
        </div>
        <div className='col-span-4 p-10' >
          <h1 className='text-3xl-text-center font-bold' >
            All Collections
          </h1>
          <div className='flex justify-center items-center my-8 font-mediumtext-lg'>
            <p onClick={() => { setUserListStaus(false), setHotelListStaus(true) }} className={hotelListStaus ? 'text-blue-500 p-4 border-gray-200 border-t border-1 border-r rounded cursor-pointer'
              :
              'p-4 border-gray-200 border-b b cursor-pointer'
            }  >
              Hotels
            </p>
            <p onClick={() => { setUserListStaus(true), setHotelListStaus(false) }} className={userListStaus ? 'text-blue-500 p-4 border-gray-200 border-t border-1 border-r rounded cursor-pointer'
              :
              'p-4 border-gray-200 border-b b cursor-pointer'
            }  >
              User
            </p>
          </div>
          {hotelListStaus && <div>
            {/* Add Hotel Button */}
            <div className="flex justify-end my-4">
              <button
                type="button"
                onClick={() => setModalstatus(true)}// change route if needed
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold"
              >
                + Add Hotel
              </button>
            </div>

            <div className='md:grid grid-cols-4 w-full my-5' >
              {
                allHotels?.length > 0 ?
                  allHotels?.map((hotel, index) => (



                    <div className='shadow rounded p-3 mx-4' key={index} >
                      <img width={"100%"} height={"300px"} src={hotel?.imageURL} alt="" />
                      <div className='flex flex-col justify-center items-center' >
                        <p className='text-blue-700 font-bold text-lg' >
                          {hotel?.name}
                        </p> <p className='text-red-700 font-bold' > {hotel?.district}</p>
                        <p className='text-red-700 font-bold' > {hotel?.country}</p>

                        {hotel?.status == "InActive" ?
                          <button type='button' onClick={() => activateHotel(hotel?._id)} className='w-full mt-4 py-2 rounded-lg bg-red-600 hover:bg-green-700 text-white transition font-semibold' >
                            Activate
                          </button>
                          :

                          <button type='button' onClick={() => inActivateHotel(hotel?._id)} className='w-full mt-4 py-2 rounded-lg bg-green-600 hover:bg-red-700 text-white transition font-semibold' >
                            InActivate
                          </button>
                        }
                      </div>
                    </div>
                  ))
                  :
                  <p>No hotel added yet</p>
              }
            </div>
          </div>

          }
          {userListStaus && <div>
            <div className='md:grid grid-cols-4 w-full my-5' >
              {
                allUsers?.length > 0 ?
                  allUsers?.map((user, index) => (

                    <div className='shadow rounded p-3 mx-4' >
                      <h1 className='text-red-700' >ID : {user?.username}</h1>

                      <div className='flex  justify-between  ' >

                        <img className='w-32 h-32 object-contain rounded-full border-2 border-gray-300 bg-gray-100' src=
                         {
                                user?.profImg  == ""
                                  ? "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                                  : user?.role == "googleuser"? `${user?.profImg }`:`${serverURL}/uploadImg/${user?.profImg }`
                              }
                        alt="" />

                        <div className='items-center justify-center ' ><p className='text-blue-700 font-bold text-lg' >
                          {user?.role}
                        </p>
                          <p className='text-gray-700 font-bold' >{user?.email}</p>
                        </div>
                      </div>
                    </div>




                  ))
                  :
                  <p>No User Added</p>
              }</div></div>
          }



        </div>

      </div>
      {modalstatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          {/* Background Overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setModalstatus(false)}
          ></div>

          {/* Modal Box */}
          <div className="relative bg-white rounded-2xl w-[95%] md:w-[1000px] max-h-[90vh] overflow-y-auto p-6 shadow-xl">

            {/* Close Button */}
            <div className="flex justify-end">
              <IoClose
                className="text-3xl cursor-pointer"
                onClick={() => setModalstatus(false)}
              />
            </div>

            <h1 className="text-center text-3xl font-medium mb-6">
              Hotel Details
            </h1>



            <div className='flex justy-center items-center min-h-screen scroll-auto' >
              <div className='bg-white rounded-2xl md:w-250 w-100' >
                <div className='p-10 my-20 mx-5 bg-gray-200' >

                  <div className='md:grid grid-cols-2 mt-10 w-full' >
                    <div className='px-3' >
                      <div className='mb-3' >
                        <input value={hotelDetails.name} onChange={(e) => setHotelDetails({ ...hotelDetails, name: e.target.value })} type="text" placeholder='Name' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                      </div>
                      <div className='mb-3' >
                        <input value={hotelDetails.phone} onChange={(e) => setHotelDetails({ ...hotelDetails, phone: e.target.value })} type="text" placeholder='Phone' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                      </div>
                      <div className='mb-3' >
                        <input value={hotelDetails.email} onChange={(e) => setHotelDetails({ ...hotelDetails, email: e.target.value })} type="text" placeholder='Email' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                      </div>
                      <div className='mb-3' >
                        <input value={hotelDetails.district} onChange={(e) => setHotelDetails({ ...hotelDetails, district: e.target.value })} type="text" placeholder='District' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                      </div>
                      <div className='mb-3' >
                        <input value={hotelDetails.state} onChange={(e) => setHotelDetails({ ...hotelDetails, state: e.target.value })} type="text" placeholder='State' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                      </div>
                      <div className='mb-3' >
                        <input value={hotelDetails.country} onChange={(e) => setHotelDetails({ ...hotelDetails, country: e.target.value })} type="text" placeholder='Country' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                      </div>

                    </div>
                    <div className='px-3' >
                      <div className='mb-3' >
                        <input value={hotelDetails.imageURL} onChange={(e) => setHotelDetails({ ...hotelDetails, imageURL: e.target.value })} type="text" placeholder='Image URL' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                      </div>
                      <div className='mb-3' >
                        <textarea value={hotelDetails.description} onChange={(e) => setHotelDetails({ ...hotelDetails, description: e.target.value })} type="text" placeholder='Description' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                      </div>
                      <div className='mb-3' >
                        <input value={hotelDetails.features} onChange={(e) => setHotelDetails({ ...hotelDetails, features: e.target.value })} type="text" placeholder='Features' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                      </div>
                      <div className='mb-3' >
                        <textarea value={hotelDetails.address} onChange={(e) => setHotelDetails({ ...hotelDetails, address: e.target.value })} placeholder='Address' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white'></textarea>

                      </div>
                      <div className='mb-3 flex justify-center items-center mt-10' >
                        {!preview ?
                          <label htmlFor="bookImage">
                            <input onChange={(e) => handleUploadHotelImage(e)} type="file" id='bookImage' className='hidden' />
                            <img src="https://tse4.mm.bing.net/th/id/OIP.XrO7JLo3ig3qMCDKOCW3AwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="bookImage" width={"200px"} height={"200px"} />
                          </label> :
                          <img src={preview} alt="bookImage" width={"150px"} height={"200px"} />
                        }
                      </div>
                      {preview &&
                        <div className='flex justify-center items-center  gap-2'>

                          {previewList?.map((imgurl, index) => (
                            <img src={imgurl} key={index} alt="bookImage" width={"70px"} height={"200px"} />

                          ))
                          }
                          {previewList.length < 5 && <label htmlFor="bookImage">
                            <input onChange={(e) => handleUploadHotelImage(e)} type="file" id='bookImage' className='hidden' />
                            <img src="https://tse4.mm.bing.net/th/id/OIP.XrO7JLo3ig3qMCDKOCW3AwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="bookImage" width={"70px"} height={"70px"} />
                          </label>
                          }
                        </div>
                      }
                    </div>
                  </div>
                  <div className='p-3 w-full flex md:justify-end justify-center mt-8'>
                    <button type='button' onClick={handleReset} className='py-2 px-3 rounded bg-orange-600 text-white hover:bg-white hover:border hover:text-black' >Reset
                    </button>
                    <button type='button' onClick={hadleAddHotel} className='py-2 px-3 rounded bg-green-600 text-white hover:bg-white hover:border hover:text-black' >Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>



      )}
    </>
  )
}

export default AdminHotels
