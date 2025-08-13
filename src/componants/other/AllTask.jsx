import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

    const [userData,setUserData] = useContext(AuthContext)


  return (
    <div className='p-5 bg-[#1c1c1c] rounded mt-5  ' >

 
        <div className='bg-red-400 py-2 px-4 mb-2  rounded flex justify-between'>
            <h2 className='text-lg font-medium w-1/5'>Employee Name</h2>
            <h5 className='text-lg font-medium w-1/5'>New Task</h5>
            <h5 className='text-lg font-medium w-1/5'>Active Task</h5>
            <h5 className='text-lg font-medium w-1/5'>Completed</h5>
            <h5 className='text-lg font-medium w-1/5 '>Failed</h5>
        </div>
            

       <div className='h-[80%]'>
        {userData.map(function(elem,idx){
            return  <div key={idx} className='border-2 border-emerald-500 py-2 px-4 mb-2  rounded flex justify-between'>
            <h2 className='text-lg font-medium w-1/5 text-white'>{elem.firstName}</h2>
            <h5 className='text-lg font-medium w-1/5 text-blue-600'>{elem.taskCount.newTask}</h5>
            <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{elem.taskCount.active}</h5>
            <h5 className='text-lg font-medium w-1/5 text-white'>{elem.taskCount.completed}</h5>
            <h5 className='text-lg font-medium w-1/5 text-red-600'>{elem.taskCount.failed }</h5>
         </div>
          })}
       </div>
       
       
      
    </div>
  )
}

export default AllTask
