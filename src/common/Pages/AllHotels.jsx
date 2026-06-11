 
import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { getActiveHotelsAPI, getAllActiveHotelsAPI } from "../Service/allAPI";
import { useNavigate } from "react-router-dom";
function AllHotels() {
 const navigate = useNavigate()
 const [allHotels, setAllHotels] = useState([])
    const[serachKey,setSearchKey] =useState("")
  const getAllActiveHotels = async () => {
            console.log('result.status');
    
        try {
  
          // const reqHeader = {
          //   "Authorization": `Bearer ${token}`
          // }
  
          const result = await getAllActiveHotelsAPI(serachKey)
          console.log(result.status);
          if (result.status == 200)
            setAllHotels(result.data)
        }
        catch (error) {
          console.log(error)
        }
      
    }
useEffect(() => {
   
      getAllActiveHotels()
     
  }, [])

  return (

    <>
    <Header/>
   
    <div className="bg-blue-50 min-h-screen">

      {/* Navbar */}
      {/* <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">BlueStay</h1>
        <div className="space-x-6">
          <a href="#" className="hover:text-blue-200">Home</a>
          <a href="#" className="hover:text-blue-200">Hotels</a>
          <a href="#" className="hover:text-blue-200">About</a>
          <a href="#" className="hover:text-blue-200">Contact</a>
        </div>
      </nav> */}

      {/* Hero Section */}
      <section className="bg-blue-500 text-white text-center py-20">
        <h2 className="text-4xl font-bold mb-4">
          Find Your Perfect Hotel
        </h2>
        <p className="mb-6 text-lg">
          Book hotels at the best prices around the world
        </p>

        {/* Search Box */}
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl mx-auto grid md:grid-cols-2 gap-8 text-black">
          <input
            type="text" value={serachKey} onChange={(e)=>setSearchKey(e.target.value)}
            placeholder="District"
            className="border p-2 rounded"
          />

          {/* <input
            type="date"
            className="border p-2 rounded"
          />

          <input
            type="date"
            className="border p-2 rounded"
          /> */}

          <button className="bg-blue-600 text-white rounded hover:bg-blue-700 w-50  justify-self-center" type="button" onClick={getAllActiveHotels} >
            Search
          </button>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="py-16 px-6">
        <h3 className="text-3xl font-bold text-center text-blue-700 mb-10">
          Our Hotels
        </h3>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Hotel Card */}
            {
                allHotels?.length > 0 ?
                  allHotels?.map((hotel, index) => (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img
              src={hotel?.imageURL}
              alt="hotel"
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h4 className="text-xl font-semibold">  {hotel?.name}</h4>
              <p className="text-gray-600">  {hotel?.district}, {hotel?.state},{hotel?.country}</p>
               <p className="text-gray-600">  {hotel?.description} </p>

 

              <button type="button" onClick={() => navigate(`/hotel-details/${hotel._id}`)}  className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                View
              </button>
            </div>
          </div>

                 ) )
                  :
                  <p>No hotel added yet</p>
              }

        

        </div>
      </section>

    </div>
    <Footer/>
     </>
  );
};

export default AllHotels