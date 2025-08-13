import React, { useState , useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

  const [userData,setUserData] = useContext(AuthContext)

  const [taskTitle,setTaskTitle] = useState('')
  const [taskDescription,setTaskDescription] = useState('')
  const [taskDate,setTaskDate] = useState('')
  const [assignTO,setAssignTo] = useState('')
  const [category,setCategory] = useState('')

  const [newTask,setNewTask] = useState([])

  const submitHandler = (e)=>{
   e.preventDefault()

   setNewTask({taskTitle,taskDescription, taskDate, category, active:false , neewTask:true, failed:false , completed:false })

   const data =  userData


   data.forEach(function(elem){
    if(assignTO == elem.firstName){
     elem.tasks.push(newTask)
     elem.taskCount.newTask = elem.taskCount.newTask + 1
     

    }
   })
   setUserData(data)
   console.log(data)

  //  localStorage.setItem('employees',JSON.stringify(data))

   setTaskTitle('')
   setTaskDescription('')
   setTaskDate('')
   setAssignTo('')
   setCategory('')
   
  }



  return (
    <div className='p-5 bg-[#1c1c1c] mt-5 rounded'>
    <form 
     onSubmit={(e)=>{
      submitHandler(e)
     }}
    className='flex  items-start w-full justify-between  '>
      <div className='w-1/2'>
        <div>
          <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
          <input
           value={taskTitle}
           onChange={(e)=>{
            setTaskTitle(e.target.value)
           }}
          className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='Task Title' />
        </div>
        <div>
          <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
          <input
          value={taskDate}
          onChange={(e)=>{
           setTaskDate(e.target.value)
          }} 
          className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="date" />
        </div>
        <div>
          <h3 className='text-sm text-gray-300 mb-0.5'>Assign To</h3>
          <input 
          value={assignTO}
          onChange={(e)=>{
           setAssignTo(e.target.value)
          }}
          className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='Employee Name' />
        </div>
        <div>
          <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
          <input 
          value={category}
          onChange={(e)=>{
           setCategory(e.target.value)
          }}
          className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='design ,dev, etc.' />
        </div>
      </div>

      <div className='w-2/3 flex flex-col items-start'>
        <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
        <textarea 
        value={taskDescription}
        onChange={(e)=>{
         setTaskDescription(e.target.value)
        }}
        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' name="" id="" cols="30" rows="10"></textarea>
        <button className='w-4/5 mt-4 text-sm rounded py-3 px-5 bg-emerald-500 hover:bg-emerald-600 '>Create Task</button>

      </div>

    
    </form>
  </div>
  )
}

export default CreateTask
