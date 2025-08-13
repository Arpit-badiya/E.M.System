import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/LocalStorage'



export const AuthContext = createContext()

const AuthProvider = ({children}) => {

  // localStorage.clear()


  const [userData , setUserData] = useState(null)

  useEffect(()=>{
    setLocalStorage()
    const {employees } = getLocalStorage()
    setUserData(employees)
  },[])
 
  // Persist employees to localStorage when they change
  useEffect(()=>{
    if(Array.isArray(userData)){
      localStorage.setItem('employees', JSON.stringify(userData))
    }
  },[userData])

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

  const updateTaskStatus = ({ employeeEmail, taskIndex, status }) => {
    setUserData(prev => {
      if(!Array.isArray(prev)) return prev
      const updated = prev.map(emp => {
        if(emp.email !== employeeEmail) return emp
        const tasks = emp.tasks.map((t, idx) => {
          if(idx !== taskIndex) return t
          return {
            ...t,
            active: status === 'active',
            newTask: status === 'newTask',
            completed: status === 'completed',
            failed: status === 'failed'
          }
        })
        return { ...emp, tasks, taskCount: recalcCounts(tasks) }
      })
      return updated
    })
  }



  return (
    <div>
      <AuthContext.Provider value={[userData,setUserData,{ updateTaskStatus }]}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider
