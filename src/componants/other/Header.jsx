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
  const displayName = props?.data?.firstName || 'Admin'
  return (
    <div className='flex justify-between items-center card glass px-5 py-4 animate-fade-in tilt'>
        <div>
          <h1 className='text-xl font-semibold'>Hi, {displayName} <span className='align-middle'>👋</span></h1>
          <p className='text-xs text-slate-400 mt-0.5'>Have a productive day</p>
        </div>
        <button onClick={logOutUser} className='btn btn-danger active:scale-95 transition-transform'>Logout</button>
    </div>
  )
}

export default Header
