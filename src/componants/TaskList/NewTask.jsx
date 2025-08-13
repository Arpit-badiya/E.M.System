import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const NewTask = ({data, employeeEmail, index}) => {
  const [_, __, actions] = useContext(AuthContext)
  const onAccept = () => actions.updateTaskStatus({ employeeEmail, taskIndex: index, status: 'active' })
  return (
    <div className='card p-5 flex-shrink-0 h-full w-[300px] hover-raise tilt'>
      <div className='flex justify-between items-center'>
        <h3 className='text-xs font-semibold px-2 py-1 rounded-full bg-sky-600/20 text-sky-300 border border-sky-500/30'>{data.category}</h3>
        <h4 className='text-xs text-slate-400'>{data.taskDate}</h4>
      </div>
      <h2 className='mt-4 text-xl font-semibold'>{data.taskTitle}</h2>
      <p className='text-sm mt-1.5 text-slate-300'>{data.taskDescription}</p>
      <div className='mt-4'>
        <button onClick={onAccept} className='btn bg-slate-700 hover:bg-slate-600 w-full'>Accept Task</button>
      </div>
    </div>
  )
}

export default NewTask
