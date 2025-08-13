import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const ComplateTask = ({data, employeeEmail, index}) => {
  const [_, __, actions] = useContext(AuthContext)
  const markNew = () => actions.updateTaskStatus({ employeeEmail, taskIndex: index, status: 'newTask' })
  return (
    <div className='card p-5 flex-shrink-0 h-full w-[300px] hover-raise tilt'>
      <div className='flex justify-between items-center'>
        <h3 className='text-xs font-semibold px-2 py-1 rounded-full bg-emerald-600/20 text-emerald-300 border border-emerald-500/30'>{data.category}</h3>
        <h4 className='text-xs text-slate-400'>{data.taskDate}</h4>
      </div>
      <h2 className='mt-4 text-xl font-semibold'>{data.taskTitle}</h2>
      <p className='text-sm mt-1.5 text-slate-300'>{data.taskDescription}</p>
      <div className='mt-2 flex gap-2'>
        <button className='btn btn-success w-full'>Completed</button>
        <button onClick={markNew} className='btn bg-slate-700 hover:bg-slate-600 w-full'>Reopen</button>
      </div>
    </div>
  )
}

export default ComplateTask
