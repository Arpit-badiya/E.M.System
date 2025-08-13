import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/LocalStorage'

const Header = (props) => {
  // const [username , setUsername] = useState('')

  // if(!data){
  //   setUsername('admin')
  // }else{
  //   setUsername(data.firstName)
  // }

  const logOutUser = ()=>{
   localStorage.setItem("loggedInUser","")
   props.changeUser("")
  //  window.location.reload()
  }
  ;
  console.log("localstorage firstname:",localStorage.getItem("firstName"))
  return (
    <div className='flex justify-between items-end'>
        <h1 className='text-2xl font-medium'>Hii<br /><span className='text-3xl font-semibold'>👋</span></h1>
        <button onClick={logOutUser} className='bg-red-600 text-white font-medium text-lg px-5 py-2 rounded-sm active:scale-90 transition-transform'>Logout</button>
      
    </div>
  )
}

export default Header
