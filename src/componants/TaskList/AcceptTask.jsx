import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AcceptTask = ({data, employeeEmail, index}) => {
    const [_, __, actions] = useContext(AuthContext)
    const markCompleted = () => actions.updateTaskStatus({ employeeEmail, taskIndex: index, status: 'completed' })
    const markFailed = () => actions.updateTaskStatus({ employeeEmail, taskIndex: index, status: 'failed' })
    return (
        <div className='card p-5 flex-shrink-0 h-full w-[300px] hover-raise tilt'>
            <div className='flex justify-between items-center'>
                <h3 className='text-xs font-semibold px-2 py-1 rounded-full bg-emerald-600/20 text-emerald-300 border border-emerald-500/30'>{data.category}</h3>
                <h4 className='text-xs text-slate-400'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-4 text-xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-1.5 text-slate-300'>{data.taskDescription}</p>
            <div className='flex justify-between gap-2 mt-4'>
                <button onClick={markCompleted} className='btn btn-success text-sm'>Mark as Completed</button>
                <button onClick={markFailed} className='btn btn-danger text-sm'>Mark as Failed</button>
            </div>
        </div>
    )
}

export default AcceptTask
