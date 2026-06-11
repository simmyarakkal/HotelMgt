import commonAPI from "./commonAPI";
import { serverURL } from "./serverURL";
//register
export const registerAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/register`, reqBody)
}
//login 
export const loginAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/login`, reqBody)

}
//google login

export const googleLoginAPI= async (reqBody,reHeader)=>{
    return await commonAPI("POST",`${serverURL}/google-login`,reqBody,reHeader )
}


/////////////////////////admin////////////////////
//get all hotels
export const getAllAdminHotelsAPI= async ( reHeader)=>{
    return await commonAPI("GET",`${serverURL}/admin-hotel` ,"",reHeader)
}


//get all users
export const getAllUsesAPI= async ( reHeader)=>{
    return await commonAPI("GET",`${serverURL}/admin-alluser` ,"",reHeader)
}

//add hotel
export const addHotelAPI= async (reqBody,reHeader)=>{
    return await commonAPI("POST",`${serverURL}/add-hotel`,reqBody,reHeader)
}

//activate hotel
export const activateHotelAPI= async (id, reHeader)=>{
    return await commonAPI("PUT",`${serverURL}/activate-hotel/${id}` ,"",reHeader)
}

//activate hotel
export const inActivateHotelAPI= async ( id,reHeader)=>{
    return await commonAPI("PUT",`${serverURL}/InActivate-hotel/${id}` ,"",reHeader)
}

//get all hotelsl
export const getActiveHotelsAPI= async ( serachKey)=>{
    return await commonAPI("GET",`${serverURL}/active-hotel?search=${serachKey}`)
}

//get single hotel
export const getSingleHotelAPI= async ( id)=>{
    return await commonAPI("GET",`${serverURL}/hotel-details/${id}`,""  )
}
//get all hotelsl
export const getAllActiveHotelsAPI= async ( serachKey)=>{
    return await commonAPI("GET",`${serverURL}/allactive-hotel?search=${serachKey}`)
}

//////////////booking


//add hotel
export const bookHotelRequestAPI= async (reqBody,reHeader)=>{
    return await commonAPI("POST",`${serverURL}/bookrequest-hotel`,reqBody,reHeader)
}
export const getUserBookingDetailsAPI= async ( reHeader)=>{
    return await commonAPI("GET",`${serverURL}/user-booking`,"" ,reHeader )
}


export const getAdminUserBookingDetailsAPI= async ( reHeader)=>{
    return await commonAPI("GET",`${serverURL}/adminuser-booking`,"" ,reHeader )
}
export const getSingleBookingDetailsAPI= async (id, reHeader)=>{
    return await commonAPI("GET",`${serverURL}/single-booking/${id}`,"" ,reHeader )
}
//Update Booking
export const updateHotelBookingRequestAPI= async (reqBody,reHeader)=>{
    return await commonAPI("PUT",`${serverURL}/update_booking`,reqBody,reHeader)
}
//Cancel Booking
export const cancelHotelBookingRequestAPI= async (reqBody,reHeader)=>{
    return await commonAPI("PUT",`${serverURL}/cancel_booking`,reqBody,reHeader)
}
