import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { getUserBookingDetailsAPI } from '../Service/allAPI'
import { format } from 'date-fns'

function History() {
    const [currentPage, setCurrentPage] = useState(1);
const recordsPerPage =10;
const lastIndex = currentPage * recordsPerPage;
const firstIndex = lastIndex - recordsPerPage;

    const [token, setToken] = useState("")
      const navigate = useNavigate()
       const [userId, setUserId ]= useState("")
           const [booingDetails, setBooingDetails] = useState([])
           
  const getHotelBookingDetails = async () => {
      
              try {
                 const reqHeader = {
            "Authorization": `Bearer ${token}`
          }
        
              
                  const result = await getUserBookingDetailsAPI(reqHeader)
              console.log(`user  booke ,${result.data}`)
                  if (result.status === 200) {
                      setBooingDetails(result.data)
                  }
      
              } catch (err) {
                  console.log(err)
              }
      
          }
     useEffect(() => {
            
             if (!sessionStorage.getItem("token")) {
       toast.warning('Please login to continue')
        navigate("/login")
        }
        else{
        setToken(sessionStorage.getItem("token"))
       
          const user =JSON.parse(sessionStorage.getItem("existingUser"))
       console.log ('i  '+user?._id)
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
   <Header/>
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
      className={`px-3 py-1 rounded ${
        currentPage === index + 1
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
<div className="min-h-screen bg-gray-100 p-6">

<div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-6">

<h1 className="text-3xl font-bold mb-6">

My Booking History

</h1>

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
Requested Date
</th>
<th className="p-4 text-left">
Confirmed Date
</th>
<th className="p-4 text-left">
Cancelled Date
</th>
<th className="p-4 text-center">
Booking Status
</th>

</tr>

</thead>

<tbody>

{
    bookings?.length > 0 ?
currentBookings?.map((item,index)=>(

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
{format(new Date(item?.bookingDate), "dd-MMM-yyyy hh:mm a")}
</td>
<td className="p-4">
{item?.confirmDate
    ? format(new Date(item.confirmDate), "dd-MMM-yyyy hh:mm a")
    : "Not Confirmed"}
</td>
<td className="p-4">

  {item?.cancelDate
    ? format(new Date(item.cancelDate), "dd-MMM-yyyy hh:mm a")
    : "Not Cancelled"}
</td>
<td className="p-4 text-center">

<span className={`px-4 py-1 rounded-full text-white

${item?.statusBooking==="requested" && "bg-yellow-500"}

${item?.statusBooking==="booked" && "bg-green-600"}

${item?.statusBooking==="cancelled" && "bg-red-600"}

`}>

{item?.statusBooking}

</span>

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
   <Footer/>
   </>
  )
}

export default History