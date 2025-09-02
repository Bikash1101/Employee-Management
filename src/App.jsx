import React, { use, useContext, useEffect, useState } from 'react'
import './App.css'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/DashBoard/EmployeeDashboard'
import TotalTask from './components/others/TotalTask'
import AdminDashboard from './components/DashBoard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)

  const authData = useContext(AuthContext)
  // console.log(authData?.employees)

  // useEffect(()=>{
  //   if(authData){
  //     const loggedInUser = localStorage.getItem("loggedInUser")
  //     if(loggedInUser){
  //       setUser(loggedInUser.role)
  //     }
  //   }
  // } , [authData])

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    // console.log(loggedInUser)
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      // console.log(userData)

      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }
  }, [])


  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == '123') {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
      // console.log(user)

    }
    else if (authData) {
      const employee = authData.employees.find((e) => email == e.email && password == e.password)
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
        // console.log(user)

      }
    }
    else {
      alert("Invalid Credentials")
    }
  }




  // handleLogin('admin@me.com' , 123);

  // useEffect(() =>{
  //   // setLocalStorage()
  //   getLocalStorage('employees')
  // } , [])
  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}

      {user === 'admin' && <AdminDashboard changeUser={setUser} />}

      {user === 'employee' &&
        <EmployeeDashboard
          data={loggedInUserData}
          username={loggedInUserData?.firstname}
          changeUser={setUser} />}
      {/* <EmployeeDashboard /> */}
      {/* <AdminDashboard/> */}

    </>
  )
}

export default App