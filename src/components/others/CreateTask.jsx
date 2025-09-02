import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {
  const {setUserData} = useContext(AuthContext)

  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [desc, setDesc] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')

  const [newTask, setNewTask] = useState({})

  const submitHandler = (e) => {
    e.preventDefault()
    // console.log(e.target.value)
    // console.log(taskTitle , taskDate , assignTo , category , taskDesc)
    // console.log("Task Created")

    const newTask = {
      title: title,
      desc: desc,
      date: date,
      category: category,
      active: false,
      newtask: true,
      completed: false,
      failed: false,
    };



    setNewTask(newTask)
    // console.log(task)

    const data = JSON.parse(localStorage.getItem('employees'))

    // console.log(data)
    data.forEach(function (elem) {
      if (assignTo == elem.firstname) {
        elem.tasks.push(newTask)
        console.log("Updated Employee:", elem)

        if (newTask.newtask) {
    elem.taskCount.newtask = (elem.taskCount.newtask || 0) + 1;
  }

      }


    });

    localStorage.setItem("employees", JSON.stringify(data));

    // console.log("LocalStorage Updated")

      setUserData((prev) => ({
      ...prev,
      employees: data
    }));

    const updatedData = JSON.parse(localStorage.getItem("employees"))
    console.log("updated Data:", updatedData)

    setTitle('')
    setDate('')
    setAssignTo('')
    setCategory('')
    setDesc('')


  }

  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}
        className='flex flex-wrap w-full  justify-between items-center'>
        <div className='w-1/2'>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
              }}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]' type="text" placeholder='Make a UI design' />
          </div>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
            <input
              value={date}
              onChange={(e) => {
                setDate(e.target.value)
              }}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]' type="date" />
          </div>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
            <input
              value={assignTo}
              onChange={(e) => {
                setAssignTo(e.target.value)
              }}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]' type="text" placeholder='Employee Name' />
          </div>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
            <input
              value={category}
              onChange={(e) => {
                setCategory(e.target.value)
              }}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]' type="text" placeholder='design,dev,etc' />
          </div>
        </div>


        <div className='w-2/5 flex flex-col items-start '>
          <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
          <textarea
            value={desc}
            onChange={(e) => {
              setDesc(e.target.value)
            }}
            className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400' name="" id="" cols="30" rows="10"></textarea>
          <button className='bg-emerald-500 hover:bg-emerald-600 px-5 py-2 rounded text-sm mt-4 w-full'>Create Task</button>
        </div>

      </form>
    </div>
  )
}

export default CreateTask