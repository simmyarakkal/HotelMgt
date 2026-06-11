import React, { useEffect, useState } from 'react'
import { cancelHotelBookingRequestAPI, getAdminUserBookingDetailsAPI, getSingleBookingDetailsAPI, updateHotelBookingRequestAPI } from '../../common/Service/allAPI';
import { useNavigate } from 'react-router-dom';
import AdminHotels from './AdminHotels';
import AdminSidebar from '../Components/AdminSidebar';
import AdminHeader from '../Components/AdminHeader';
import { format } from 'date-fns';
import { IoClose } from 'react-icons/io5';
import { toast } from 'react-toastify';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

function AdminBookings() {
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;

  const [token, setToken] = useState("")
  const navigate = useNavigate()
  const [userId, setUserId] = useState("")
  const [booingDetails, setBooingDetails] = useState([])
  const [details, setDetails] = useState({
    _id: "", hotelId: "", userId: "", startDate: "", endDate: "", noofAdults: "", noofChidren: "0", bookingAmount: "", bookingDetails: ""
  })
  const [modalstatus, setModalstatus] = useState(false)
  const getHotelBookingDetails = async () => {

    try {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }


      const result = await getAdminUserBookingDetailsAPI(reqHeader)

      if (result.status === 200) {
        setBooingDetails(result.data)
      }

    } catch (err) {
      console.log(err)
    }

  }
  const getSingleBookingDetais = async (id) => {

    try {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }


      const result = await getSingleBookingDetailsAPI(id, reqHeader)
      
      if (result.status === 200) {
        setDetails(result.data)
        setModalstatus(true)
      }

    } catch (err) {
      console.log(err)
    }

  }
  const handleReset = () => {
    setDetails({
      startDate: "", endDate: "", noofAdults: "", noofChidren: "0", bookingAmount: "", bookingDetails: ""
    }
    )

  }


  const hadleAddHotelBooking = async () => {
    const {
      _id, hotelId, userId, startDate, endDate, noofAdults, noofChidren, bookingAmount, bookingDetails

    } = details
    console.log(details);
    if (!hotelId._id || !userId._id || !endDate || !startDate || !noofAdults || !noofChidren || !bookingDetails || !bookingAmount
    ) {
      toast.warning('Fill  details ')

    }
    else {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const reqBody = new FormData()
      //reqBody.append("title",title)


      reqBody.append("_id", _id)
      reqBody.append("startDate", startDate)
      reqBody.append("endDate", endDate)
      reqBody.append("noofAdults", noofAdults)
      reqBody.append("noofChidren", noofChidren)
      reqBody.append("bookingAmount", bookingAmount)
      reqBody.append("bookingDetails", bookingDetails)




      try {
        const result = await updateHotelBookingRequestAPI(reqBody, reqHeader)
        console.log(result);
        if (result.status == 200) {
          toast.success(`Booking Details added Sucessfully!!`)
          handleReset();
          setModalstatus(false)
          getHotelBookingDetails()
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
  const hadleCancelHotelBooking = async () => {
    const {
      _id

    } = details

    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const reqBody = new FormData()
    //reqBody.append("title",title)  
    reqBody.append("_id", _id)
    try {
      const result = await cancelHotelBookingRequestAPI(reqBody, reqHeader)
      console.log(result);
      if (result.status == 200) {
        toast.success(`Booking Details Cancelled Sucessfully!!`)
        handleReset();
        setModalstatus(false)
        getHotelBookingDetails()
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

  useEffect(() => {

    if (!sessionStorage.getItem("token")) {
      toast.warning('Please login to continue')
      navigate("/login")
    }
    else {
      setToken(sessionStorage.getItem("token"))

      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      console.log('i  ' + user?._id)
      setUserId(user?._id)
      getHotelBookingDetails()
    }
  }, [token])

  const bookings = Array.isArray(booingDetails) ? booingDetails : [];

  const currentBookings = bookings.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(
    bookings.length / recordsPerPage
  );

  return (

    <>
      <AdminHeader />
      <div className='md:grid grid-cols-5 gap-2' >
        <div className='col-span-1' >
          <AdminSidebar />
        </div>
        <div className='col-span-4 p-10' >

          <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-6">

              <h1 className="text-3xl font-bold mb-6">

                Booking Details

              </h1>
              <div className="flex justify-center items-center gap-2 mt-4">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
                >
                  Previous
                </button>

                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`px-3 py-1 rounded ${currentPage === index + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200"
                      }`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead>

                    <tr className="bg-gray-200">

                      <th className="p-4 text-left">
                        Hotel Name
                      </th>

                      <th className="p-4 text-left">
                        District
                      </th>
                      <th className="p-4 text-left">
                        User Name
                      </th>
                      <th className="p-4 text-left">
                        User Phone
                      </th>
                      <th className="p-4 text-left">
                        Requested Date
                      </th>

                      <th className="p-4 text-center">
                        Booking Status
                      </th>
                      <th className="p-4 text-center">
                        Action
                      </th>
                    </tr>

                  </thead>

                  <tbody>

                    {
                      bookings?.length > 0 ?
                        currentBookings?.map((item, index) => (

                          <tr
                            key={index}
                            className="border-b hover:bg-gray-50"
                          >

                            <td className="p-4">
                              {item?.hotelId.name}
                            </td>

                            <td className="p-4">
                              {item?.hotelId.district}
                            </td>
                            <td className="p-4">
                              {item?.userId.username}
                            </td>
                            <td className="p-4">
                              {item?.customerPhone}
                            </td>
                            <td className="p-4">
                              {format(new Date(item?.bookingDate), "dd-MMM-yyyy hh:mm a")}
                            </td>

                            <td className="p-4 text-center">

                              <span className={`px-4 py-1 rounded-full text-white

${item?.statusBooking === "requested" && "bg-yellow-500"}

${item?.statusBooking === "booked" && "bg-green-600"}

${item?.statusBooking === "cancelled" && "bg-red-600"}

`}>

                                {item?.statusBooking}

                              </span>

                            </td>
                            <td>
                              <button className="bg-blue-600 text-white rounded hover:bg-blue-700 w-50  justify-self-center" type="button" onClick={() => getSingleBookingDetais(item?._id)} >
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))
                        :
                        <tr>
                          <td className="p-4" colSpan={4} > No Data</td></tr>
                    }

                  </tbody>

                </table>

              </div>

            </div>

          </div>
        </div>
      </div>
      {modalstatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[100vh] overflow-y-auto">

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="text-2xl font-bold text-gray-800">
                Booking Details
              </h2>

              <IoClose
                className="text-3xl cursor-pointer text-gray-500 hover:text-red-500"
                onClick={() => setModalstatus(false)}
              />
            </div>

            <div className="p-6">

              {/* Hotel & User Information */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">

                {/* Hotel Card */}
                <div className="bg-blue-50 rounded-xl p-5 border">
                  <h3 className="text-lg font-semibold text-blue-700 mb-4">
                    Hotel Information
                  </h3>

                  <div className="space-y-2 text-gray-700">
                    <p><span className="font-semibold">Hotel:</span> {details.hotelId?.name}</p>
                    <p><span className="font-semibold">District:</span> {details.hotelId?.district}</p>
                    <p><span className="font-semibold">State:</span> {details.hotelId?.state}</p>
                    <p><span className="font-semibold">Country:</span> {details.hotelId?.country}</p>
                    <p><span className="font-semibold">Email:</span> {details.hotelId?.email}</p>
                    <p><span className="font-semibold">Phone:</span> {details.hotelId?.phone}</p>
                  </div>
                </div>

                {/* User Card */}
                <div className="bg-green-50 rounded-xl p-5 border">
                  <h3 className="text-lg font-semibold text-green-700 mb-4">
                    Guest Information
                  </h3>

                  <div className="space-y-2 text-gray-700">
                    <p><span className="font-semibold">Name:</span> {details.userId?.username}</p>
                    <p><span className="font-semibold">PhoneNo:</span> {details.customerPhone}</p>
                    <p><span className="font-semibold">Email:</span> {details.userId?.email}</p>
                    <p><span className="font-semibold">Address:</span> {details.userId?.address}</p>
                    <p><span className="font-semibold">Requested Date:</span> {format(new Date(details?.bookingDate), "dd-MMM-yyyy hh:mm a")}</p>
                    <p>
                      <span className="font-semibold">Confirmed Date:</span>{" "}
                      {details?.confirmDate
                        ? format(new Date(details.confirmDate), "dd-MMM-yyyy hh:mm a")
                        : "Not Confirmed"}
                    </p>

                    <p>
                      <span className="font-semibold">Cancelled Date:</span>{" "}
                      {details?.cancelDate
                        ? format(new Date(details.cancelDate), "dd-MMM-yyyy hh:mm a")
                        : "Not Cancelled"}
                    </p>


                  </div>
                </div>

              </div>

              {/* Booking Form */}
              <div className="bg-gray-50 rounded-xl p-6 border">

                <h3 className="text-lg font-semibold text-gray-800 mb-5">
                  Booking Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

                  {/* Start Date */}
                  <div>
                    <label className="block mb-1 text-sm font-medium">
                      Check In
                    </label>
                         <DatePicker
                      selected={details.startDate ? new Date(details.startDate) : null}
                      onChange={(date) =>
                        setDetails({ ...details, startDate: date })
                      }
                      dateFormat="dd/MM/yyyy"
                      placeholderText="Select Date"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />  
                  </div>

                  {/* End Date */}
                  <div>
                    <label className="block mb-1 text-sm font-medium">
                      Check Out
                    </label>
                    <DatePicker
                      selected={details.endDate ? new Date(details.endDate) : null}
                      onChange={(date) =>
                        setDetails({ ...details, endDate: date })
                      }
                      dateFormat="dd/MM/yyyy"
                      placeholderText="Select Date"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />             </div>

                  {/* Adults */}
                  <div>
                    <label className="block mb-1 text-sm font-medium">
                      Adults
                    </label>
                    <input
                      type="number"
                      value={details.noofAdults}
                      onChange={(e) =>
                        setDetails({ ...details, noofAdults: e.target.value })
                      }
                      className="w-full border rounded-lg p-3"
                    />
                  </div>

                  {/* Children */}
                  <div>
                    <label className="block mb-1 text-sm font-medium">
                      Children
                    </label>
                    <input
                      type="number"
                      value={details.noofChidren}
                      onChange={(e) =>
                        setDetails({ ...details, noofChidren: e.target.value })
                      }
                      className="w-full border rounded-lg p-3"
                    />
                  </div>

                  {/* Amount */}
                  <div>
                    <label className="block mb-1 text-sm font-medium">
                      Amount
                    </label>
                    <input
                      type="number"
                      value={details.bookingAmount}
                      onChange={(e) =>
                        setDetails({ ...details, bookingAmount: e.target.value })
                      }
                      className="w-full border rounded-lg p-3"
                    />
                  </div>

                </div>
                <div className="mt-4">
                  <label className="block mb-1 font-medium">
                    Booking Notes
                  </label>

                  <textarea
                    rows="4"
                    value={details.bookingDetails}
                    onChange={(e) =>
                      setDetails({ ...details, bookingDetails: e.target.value })
                    }
                    className="w-full border rounded-lg p-3"
                  />
                </div>

              </div>

              {/* Footer Buttons */}
              <div className="flex justify-end gap-3 mt-6">


                {details?.statusBooking == "requested" ?
                  <><button type='button'
                    onClick={handleReset}
                    className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100"
                  >

                    Reset
                  </button>
                    <button
                      onClick={hadleCancelHotelBooking} type='button'
                      className="px-6 py-3 rounded-lg bg-yellow-600 text-white hover:bg-yellow-700"
                    >
                      Cancel Booking
                    </button>
                    <button type='button'
                      onClick={hadleAddHotelBooking}
                      className="px-6 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700"
                    >
                      Submit Booking
                    </button></>
                  :
                  details?.statusBooking == "booked" &&

                  <button
                    onClick={hadleCancelHotelBooking} type='button'
                    className="px-6 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700"
                  >
                    Cancel Booking
                  </button>





                }
              </div>

            </div>
          </div>
        </div>



      )}

    </>
  )
}
export default AdminBookings