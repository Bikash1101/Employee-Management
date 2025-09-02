import React from 'react'
import Header from '../others/Header'
import TotalTask from '../others/TotalTask'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({ data, username, changeUser }) => {
  // console.log(data)
  return (
    <div className='p-10 bg-[#1c1c1c] h-screen'>
      {/* <h1>{data.id}</h1> */}
     <Header changeUser={changeUser} username={username} />
      <TotalTask data={data} />
      <TaskList data={data} />
    </div>
  )
}

export default EmployeeDashboard