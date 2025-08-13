import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import ComplateTask from './ComplateTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
    return (
        <div id='task-list' className='h-[55%] overflow-x-auto w-full flex items-center justify-start gap-5 py-5 flex-nowrap mt-10 stagger'>
         {data.tasks.map((elem,idx)=>{
            if(elem.active){
                return (
                  <div key={idx} className='task-card'>
                    <AcceptTask data={elem} employeeEmail={data.email} index={idx} />
                  </div>
                )
            }
            if(elem.newTask){
                return (
                  <div key={idx} className='task-card'>
                    <NewTask data={elem} employeeEmail={data.email} index={idx} />
                  </div>
                )
            }
            if(elem.completed){
                return (
                  <div key={idx} className='task-card'>
                    <ComplateTask data={elem} employeeEmail={data.email} index={idx} />
                  </div>
                )
            }
            if(elem.failed){
                return (
                  <div key={idx} className='task-card'>
                    <FailedTask data={elem} employeeEmail={data.email} index={idx} />
                  </div>
                )
            }
         })}
        </div>
    )
}

export default TaskList
