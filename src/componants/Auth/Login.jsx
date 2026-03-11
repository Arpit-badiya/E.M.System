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
    <div className='min-h-screen w-screen flex items-center justify-center px-4 animate-fade-in'>
      <div className='card glass w-full max-w-md p-8 hover-raise tilt'>
        <div className='text-center mb-6'>
          <h1 className='text-3xl font-bold heading'>Welcome back</h1>
          <p className='text-sm text-slate-400 mt-1'>Sign in to your account</p>
        </div>
        <form 
          onSubmit={(e)=>{ submitHandler(e) }}
          className='flex flex-col gap-3'>
          <label className='text-sm text-slate-300'>Email</label>
          <input
            value={email}
            onChange={(e)=>{ setEmail(e.target.value) }}
            required
            className='w-full rounded-lg outline-none bg-[#0f172a] border border-slate-700 focus:border-sky-500 py-3 px-4 text-base placeholder:text-slate-500'
            type="email" placeholder='Enter your email'
          />
          <label className='text-sm text-slate-300 mt-1'>Password</label>
          <input 
            value={password}
            onChange={(e)=>{ setPassword(e.target.value) }}
            required
            className='w-full rounded-lg outline-none bg-[#0f172a] border border-slate-700 focus:border-sky-500 py-3 px-4 text-base placeholder:text-slate-500'
            type="password" placeholder='Enter your password'
          />
          <button className='btn btn-primary mt-4 w-full'>Login</button>
         
        </form>
      </div>
    </div>
  )
}

export default Login
