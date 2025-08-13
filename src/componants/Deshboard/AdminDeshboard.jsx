import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

const AdminDeshboard = (props) => {
  return (
    <div className='h-screen w-full p-6 md:p-10 animate-fade-in'>
      <Header changeUser={props.changeUser}/>
     <CreateTask />
     <AllTask />

    </div>
  )
}

export default AdminDeshboard
