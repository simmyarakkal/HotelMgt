import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'

export const userUpdateContext=createContext("")
export const adminUpdateContext=createContext("")
function ContextShare({children}) {
  
   const [userEditResponse,setuserEditResponse] =useState({})
const [adminEditResponse,setAdminEditResponse] =useState({})
  return (
    <>
    <userUpdateContext.Provider value={{userEditResponse,setuserEditResponse}}>
        <adminUpdateContext.Provider value={{adminEditResponse,setAdminEditResponse}}>
    {children}
    </adminUpdateContext.Provider>
    </userUpdateContext.Provider>
        
    </>
  
  )
}

export default ContextShare