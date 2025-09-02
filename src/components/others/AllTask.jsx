import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

    const authData = useContext(AuthContext)
    console.log(authData.employees)
    return (
        <div className='bg-[#1c1c1c] p-5 mt-5 rounded-2xl flex flex-col gap-3 h-60 '>

            <div className='bg-gray-300 py-2 px-4 flex gap-2 justify-between rounded text-center '>
                <h2 className='w-1/5 text-black text-xl font-bold'>Employee Name</h2>
                <h3 className='w-1/5 text-black text-xl font-bold'>New Task</h3>
                <h5 className='w-1/5 text-black text-xl font-bold'>Accept Task</h5>
                <h5 className='w-1/5 text-black text-xl font-bold' >Complete Task</h5>
                <h5 className='w-1/5 text-black text-xl font-bold'>Failed Task</h5>
            </div>
            <div id='tasklist' className='overflow-y-scroll'>
                {authData.employees.map((elem, id) => {
                    return <div key={id} className=' py-2 px-4 flex justify-between rounded items-center text-center ' >
                        <h2 className='w-1/5 '>{elem.firstname}</h2>
                        <h3 className='w-1/5 text-blue-500'>{elem.taskCount.newtask}</h3>
                        <h5 className='w-1/5 text-orange-400'>{elem.taskCount.active}</h5>
                        <h5 className='w-1/5 text-green-400'>{elem.taskCount.completed}</h5>
                        <h5 className='w-1/5 text-red-500'>{elem.taskCount.failed}</h5>
                    </div>
                })}
            </div>


        </div>
    )
}

export default AllTask