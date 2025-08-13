import React, { useState , useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

  const [userData,setUserData] = useContext(AuthContext)

  const [taskTitle,setTaskTitle] = useState('')
  const [taskDescription,setTaskDescription] = useState('')
  const [taskDate,setTaskDate] = useState('')
  const [assignTO,setAssignTo] = useState('')
  const [category,setCategory] = useState('')

  

  const submitHandler = (e)=>{
   e.preventDefault()

   const newTask = { taskTitle, taskDescription, taskDate, category, active:false, newTask:true, failed:false, completed:false }
   const recalcCounts = (tasks)=>{
     const counts = { active:0, newTask:0, completed:0, failed:0 }
     tasks.forEach(t=>{
       if(t.active) counts.active++
       if(t.newTask) counts.newTask++
       if(t.completed) counts.completed++
       if(t.failed) counts.failed++
     })
     return counts
   }

   setUserData(prev => {
     if(!Array.isArray(prev)) return prev
     const targetName = (assignTO || '').trim().toLowerCase()
     return prev.map(emp => {
       if(emp.firstName.toLowerCase() !== targetName) return emp
       const tasks = [...emp.tasks, newTask]
       return { ...emp, tasks, taskCount: recalcCounts(tasks) }
     })
   })

  //  localStorage.setItem('employees',JSON.stringify(data))

   setTaskTitle('')
   setTaskDescription('')
   setTaskDate('')
   setAssignTo('')
   setCategory('')
   
  }



  return (
    <div className='card p-5 mt-5'>
    <form 
     onSubmit={(e)=>{
      submitHandler(e)
     }}
    className='flex items-start w-full justify-between gap-6 flex-col md:flex-row'>
      <div className='w-full md:w-1/2'>
        <div>
          <h3 className='text-sm text-slate-300 mb-0.5'>Task Title</h3>
          <input
           value={taskTitle}
           onChange={(e)=>{
            setTaskTitle(e.target.value)
           }}
          className='text-sm py-2.5 px-3 w-full md:w-4/5 rounded-lg outline-none bg-[#0f172a] border border-slate-700 focus:border-sky-500 mb-4' type="text" placeholder='Task Title' />
        </div>
        <div>
          <h3 className='text-sm text-slate-300 mb-0.5'>Date</h3>
          <input
          value={taskDate}
          onChange={(e)=>{
           setTaskDate(e.target.value)
          }} 
          className='text-sm py-2.5 px-3 w-full md:w-4/5 rounded-lg outline-none bg-[#0f172a] border border-slate-700 focus:border-sky-500 mb-4' type="date" />
        </div>
        <div>
          <h3 className='text-sm text-slate-300 mb-0.5'>Assign To</h3>
          <input 
          value={assignTO}
          onChange={(e)=>{
           setAssignTo(e.target.value)
          }}
          className='text-sm py-2.5 px-3 w-full md:w-4/5 rounded-lg outline-none bg-[#0f172a] border border-slate-700 focus:border-sky-500 mb-4' type="text" placeholder='Employee Name' />
        </div>
        <div>
          <h3 className='text-sm text-slate-300 mb-0.5'>Category</h3>
          <input 
          value={category}
          onChange={(e)=>{
           setCategory(e.target.value)
          }}
          className='text-sm py-2.5 px-3 w-full md:w-4/5 rounded-lg outline-none bg-[#0f172a] border border-slate-700 focus:border-sky-500 mb-4' type="text" placeholder='design, dev, etc.' />
        </div>
      </div>

      <div className='w-full md:w-2/3 flex flex-col items-start'>
        <h3 className='text-sm text-slate-300 mb-0.5'>Description</h3>
        <textarea 
        value={taskDescription}
        onChange={(e)=>{
         setTaskDescription(e.target.value)
        }}
        className='text-sm py-2.5 px-3 w-full md:w-4/5 rounded-lg outline-none bg-[#0f172a] border border-slate-700 focus:border-sky-500 min-h-32'></textarea>
        <button className='btn btn-primary w-full md:w-4/5 mt-4 text-sm'>Create Task</button>

      </div>

    
    </form>
  </div>
  )
}

export default CreateTask
