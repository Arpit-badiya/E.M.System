import React, { useState } from 'react'

const Login = ({handleLogin}) => {


  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')



  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email,password)

    setEmail('')
    setPassword('')
   }


  return (
    <div className='flex h-screen w-screen items-center justify-center bg-black'>
      <div className='border-2 rounded-xl border-emerald-600 p-20 '>
        <form 
        onSubmit={(e)=>{
          submitHandler(e)

        }}
        className='flex flex-col items-center justify-center'>
          <input
          value={email}
          onChange={(e)=>{
            setEmail(e.target.value)
          }}
          required className=' border-2 outline-none bg-transparent placeholder:text-gray-400 border-emerald-600 py-3 px-5 text-xl rounded-full' type="email" placeholder='Enter Your Email' 
          
          />
          <input 
          value={password}
          onChange={(e)=>{
            setPassword(e.target.value)
          }}
          required className=' border-2 mt-3 outline-none bg-transparent placeholder:text-gray-400 border-emerald-600 py-3 px-5 text-xl rounded-full' type="password" placeholder='Enter Your Password'
           />
          <button className='text-white mt-5 outline-none border-none placeholder:text-white bg-emerald-600 py-3 px-5 text-xl rounded-full'>Login</button>
        </form>

      </div>

    </div>
  )
}

export default Login
