import React from 'react'
import Header from '../other/Header'
import TaskListNumber from '../other/TaskListNumber'
import TaskList from '../TaskList/TaskList'

const EmployeDeshboard = (props) => {
  return (
    
    <div className='p-6 md:p-10 h-screen animate-fade-in'>
     
        <Header changeUser={props.changeUser} data={props.data}/>
        <TaskListNumber data={props.data}/>
        <TaskList data={props.data}/>
      
    </div>
  )
}

export default EmployeDeshboard
