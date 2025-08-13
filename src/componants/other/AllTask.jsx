import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

    const [userData,setUserData] = useContext(AuthContext)


  return (
    <div className='card p-5 mt-6 tilt'>
      <div className='py-2 px-4 mb-3 rounded flex justify-between border-b border-slate-700/50'>
        <h2 className='text-sm font-medium w-1/5 text-slate-300'>Employee</h2>
        <h5 className='text-sm font-medium w-1/5 text-slate-300'>New</h5>
        <h5 className='text-sm font-medium w-1/5 text-slate-300'>Active</h5>
        <h5 className='text-sm font-medium w-1/5 text-slate-300'>Completed</h5>
        <h5 className='text-sm font-medium w-1/5 text-slate-300'>Failed</h5>
      </div>
      <div className='max-h-[50vh] overflow-y-auto pr-2'>
        {userData.map(function(elem,idx){
          return  (
            <div key={idx} className='py-3 px-4 mb-2 rounded flex justify-between bg-[#0f172a] border border-slate-700/40'>
              <h2 className='text-sm font-medium w-1/5'>{elem.firstName}</h2>
              <h5 className='text-sm font-semibold w-1/5 text-sky-300'>{elem.taskCount.newTask}</h5>
              <h5 className='text-sm font-semibold w-1/5 text-amber-300'>{elem.taskCount.active}</h5>
              <h5 className='text-sm font-semibold w-1/5 text-emerald-300'>{elem.taskCount.completed}</h5>
              <h5 className='text-sm font-semibold w-1/5 text-rose-400'>{elem.taskCount.failed }</h5>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AllTask
