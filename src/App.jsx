import { useEffect, useState, useContext } from 'react'
import Login from './componants/Auth/Login'
import EmployeDeshboard from './componants/Deshboard/EmployeDeshboard'
import AdminDeshboard from './componants/Deshboard/AdminDeshboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData,setUserData] = useContext(AuthContext)
  
  useEffect(()=>{
    const stored = localStorage.getItem("loggedInUser")
    if(stored){
      const parsed = JSON.parse(stored)
      setUser(parsed.role)
      if(parsed.role === "employee" && Array.isArray(userData)) {
        const employee = userData.find(e => e.email === parsed.email)
        if(employee) {
          setLoggedInUserData(employee)
        }
      }
    }
  },[userData])

  const handleLogin = (email, password) => {
    if (email === "admin@me.com" && password === "123") {
      setUser("admin")
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }))
      return
    }

    if (Array.isArray(userData)) {
      const employee = userData.find(
        (e) => email === e.email && password === e.password
      )

      if (employee) {
        setUser("employee")
        setLoggedInUserData(employee)
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({
            role: "employee",
            email: employee.email,
          }),
        )
        return
      }
    }

    alert("Invalid email or password")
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