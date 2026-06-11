import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { bookHotelRequestAPI, getSingleHotelAPI } from '../Service/allAPI'
import { useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { serverURL } from '../Service/serverURL'
import { toast } from 'react-toastify'
import { IoClose } from 'react-icons/io5'

function HotelDetails() {
    const [modalstatus, setModalstatus] = useState(false)
    const { id } = useParams()
    const [token, setToken] = useState("")
    const navigate = useNavigate()
    const [hotelDetails, setHotel] = useState({})
    const [userId, setUserId] = useState("")
    const [phone, setPhone] = useState("")

const handlePhoneChange = (e) => {
  const value = e.target.value;

  // Allow only digits, + and -
  if (/^[0-9+-]*$/.test(value)) {
    setPhone(value);
  }
};
    const handleBooking = async () => {
        if (token) {

            const reqHeader = {
                "Authorization": `Bearer ${token}`
            }
            const reqBody = new FormData()
            //reqBody.append("title",title)
if(!phone)
{
toast.warning('Enter phone number to contact')
}
else{
            console.log('id....  ' + id)
            reqBody.append("hotelId", id)
            reqBody.append("userId", userId)
            reqBody.append("customerPhone", phone)
            try {

                const result = await bookHotelRequestAPI(reqBody, reqHeader)
                console.log(result);
                if (result.status == 200) {
                    toast.success(`Your hotel booking request has been received successfully. We will contact you shortly. Thank you for your patience.`)
                    navigate('/')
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
        else {
            toast.warning('Please login to continue')
            navigate("/login")
        }
    }
    const getHotelDetails = async () => {

        try {

            const result = await getSingleHotelAPI(id)

            if (result.status === 200) {
                setHotel(result.data)
            }

        } catch (err) {
            console.log(err)
        }

    }

    useEffect(() => {
        getHotelDetails()
        if (sessionStorage.getItem("token")) {
            setToken(sessionStorage.getItem("token"))
            const user = JSON.parse(sessionStorage.getItem("existingUser"))

            setUserId(user?._id)
        }
    }, [token])

    return (
        <>
            <Header />
            {
                hotelDetails?.length > 0 ?
                    hotelDetails?.map((hotel, index) => (

                        <div className='bg-gray-100 min-h-screen p-5'>

                            <div className='max-w-6xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden'>

                                {/* Main Image */}

                                <img
                                    src={hotel?.imageURL}
                                    className='w-full h-[400px] object-cover'
                                    alt=''
                                />

                                <div className='p-6'>

                                    <h1 className='text-4xl font-bold mb-2'>

                                        {hotel?.name}

                                    </h1>

                                    <p className='text-gray-600 text-lg mb-4'>

                                        {hotel?.district}, {hotel?.state}, {hotel?.country}

                                    </p>

                                    {/* Extra Images */}


                                    <h3 className='text-2xl font-semibold mb-3'>
                                        Gallery
                                    </h3>
                                    <div className='overflow-hidden w-full'>

                                        <div
                                            className='flex gap-4 animate-scroll w-max'
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.animationPlayState = "paused"
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.animationPlayState = "running"
                                            }}
                                        >

                                            {[...hotel?.uploadImages, ...hotel?.uploadImages].map((img, index) => (

                                                <img
                                                    key={index}
                                                    src={`${serverURL}/uploadImg/${img}`}
                                                    className='w-72 h-48 rounded-lg object-cover flex-shrink-0'
                                                    alt=''
                                                />

                                            ))}

                                        </div>

                                    </div>


                                    {/* Description */}

                                    <div className='mt-8'>

                                        <h3 className='text-2xl font-semibold mb-3'>
                                            Description
                                        </h3>

                                        <p className='text-gray-700'>
                                            {hotel?.description}
                                            <br />
                                            {hotel?.features}
                                        </p>

                                        {/* Book Now Button */}

                                        <div className='mt-8 flex justify-center md:justify-start'>

                                            <button type='button' onClick={() => setModalstatus(true)}
                                                className='bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition'
                                            >
                                                Book Now
                                            </button>

                                        </div>

                                    </div>

                                </div>
                            </div>
                        </div>

                    ))

                    :
                    <p> No Data </p>
            }
            {modalstatus && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">

                   <div className="relative bg-white rounded-3xl w-[95%] md:w-[500px] overflow-hidden shadow-2xl">

  {/* Header */}
  <div className="bg-gradient-to-r from-blue-800 to-blue-500 p-6 text-white">
    <div className="flex justify-between items-center">
      <h1 className="text-2xl font-semibold">
        Contact Information
      </h1>

      <IoClose
        className="text-3xl cursor-pointer hover:scale-110 transition"
        onClick={() => setModalstatus(false)}
      />
    </div>

    <p className="text-sm mt-2 text-blue-100">
      Enter your contact number to complete the booking.
    </p>
  </div>

  {/* Body */}
  <div className="p-8 bg-gray-50">
    <label className="block text-gray-700 font-medium mb-2">
      Phone Number
    </label>

    <input
      type="text"
      value={phone}
      onChange={handlePhoneChange}
      placeholder="Enter your phone number"
      className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <div className="flex justify-end gap-3 mt-8">
      <button
        type="button"
        onClick={() => setModalstatus(false)}
        className="px-5 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
      >
        Cancel
      </button>

      <button
        type="button"
        onClick={handleBooking}
        className="px-5 py-2 rounded-xl bg-blue-700 text-white hover:bg-blue-800 transition"
      >
        Confirm Booking
      </button>
    </div>
  </div>
</div>
                </div>



            )}
            <Footer />
        </>
    )

}


export default HotelDetails