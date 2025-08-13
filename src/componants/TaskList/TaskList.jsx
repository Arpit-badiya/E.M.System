import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import ComplateTask from './ComplateTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
    return (
        <div id='task-list' className='h-[55%] overflow-x-auto w-full flex items-center justify-start gap-5 py-5 flex-nowrap mt-10 '>
         {data.tasks.map((elem,idx)=>{
            if(elem.active){
                return <AcceptTask key={idx} data={elem}/>
            }
            if(elem.newTask){
                return <NewTask key={idx} data={elem}/>
            }
            if(elem.completed){
                return <ComplateTask key={idx} data={elem}/>
            }
            if(elem.failed){
                return <FailedTask key={idx} data={elem}/>
            }
         })}
        </div>
    )
}

export default TaskList
