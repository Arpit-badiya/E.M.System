import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 stagger'>
      <div className='card p-5 hover-raise tilt'>
        <h2 className='text-3xl font-bold text-sky-300'>{data.taskCount.newTask}</h2>
        <h3 className='text-sm text-slate-400 mt-1'>New Task</h3>
      </div>
      <div className='card p-5 hover-raise tilt'>
        <h2 className='text-3xl font-bold text-emerald-300'>{data.taskCount.completed}</h2>
        <h3 className='text-sm text-slate-400 mt-1'>Completed Task</h3>
      </div>
      <div className='card p-5 hover-raise tilt'>
        <h2 className='text-3xl font-bold text-amber-300'>{data.taskCount.active}</h2>
        <h3 className='text-sm text-slate-400 mt-1'>Accepted Task</h3>
      </div>
      <div className='card p-5 hover-raise tilt'>
        <h2 className='text-3xl font-bold text-rose-300'>{data.taskCount.failed}</h2>
        <h3 className='text-sm text-slate-400 mt-1'>Failed Task</h3>
      </div>
    </div>
  )
}

export default TaskListNumber
