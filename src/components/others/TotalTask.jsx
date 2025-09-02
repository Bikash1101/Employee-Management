import React from 'react'

const TotalTask = ({data}) => {
  return (
    <div className='flex justify-between gap-5 screen mt-10'>
      <div className='rounded-xl  w-[45%] py-6 px-9 bg-red-400'>
        <h2 className='text-2xl font-semibold'>{data.taskCount.newtask}</h2>
        <h3 className='text-xl font-medium'>New Task</h3>
      </div>
      <div className='rounded-xl  w-[45%] py-6 px-9 bg-green-400'>
        <h2 className='text-2xl font-semibold'>{data.taskCount.completed}</h2>
        <h3 className='text-xl font-medium'>Completed Task</h3>
      </div>
      <div className='rounded-xl  w-[45%] py-6 px-9 bg-blue-400'>
        <h2 className='text-2xl font-semibold'>{data.taskCount.active}</h2>
        <h3 className='text-xl font-medium'>Accepted</h3>
      </div>
      <div className='rounded-xl  w-[45%] py-6 px-9 bg-yellow-400'>
        <h2 className='text-2xl font-semibold'>{data.taskCount.failed}</h2>
        <h3 className='text-xl font-medium'>Failed</h3>
      </div>

    </div>
  )
}

export default TotalTask