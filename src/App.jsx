import { useEffect, useState, React, useContext } from 'react'
import Login from './componants/Auth/Login'
import EmployeDeshboard from './componants/Deshboard/EmployeDeshboard'
import AdminDeshboard from './componants/Deshboard/AdminDeshboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData,setUserData] = useContext(AuthContext)
  
  useEffect(()=>{
    const loggedInUser = localStorage.getItem("loggedInUser")
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      if(userData.role === "employee" && authData) {
        const employee = authData.employees.find(e => e.email === userData.email)
        if(employee) {
          setLoggedInUserData(employee)
        }
      }
    }
  },[userData])

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setUser("admin")
      localStorage.setItem("loggedInUser", JSON.stringify({role: "admin"}))
    }
    else if (userData) {
      const employee = userData.find((e)=>email == e.email && e.password == password)
      if(employee){
        setUser("employee")
        setLoggedInUserData(employee)
        localStorage.setItem("loggedInUser", JSON.stringify({
          role: "employee",
          email: employee.email
        }))
      }
    } else {
      alert("Invalid Credentials");
    }
  }

  const handleLogout = () => {
    setUser(null)
    setLoggedInUserData(null)
    localStorage.removeItem("loggedInUser")
  }

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "admin" ? <AdminDeshboard changeUser={setUser} /> : (user == "employee"? <EmployeDeshboard data={loggedInUserData} changeUser={setUser} />: null)}
    </>
  )
}

export default App 