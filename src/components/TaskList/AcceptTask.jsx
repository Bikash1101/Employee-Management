import React from 'react'

const AcceptTask = ({data}) => {

  console.log(data)
  return (
    <div className=' flex-shrink-0 h-full w-[300px] p-5 bg-emerald-400 rounded-xl '>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.date}</h4>
            </div>
            <h2 className='mt-5 text-xl font-semibold'>{data.title}</h2>
            <p className='text-sm mt-1'>{data.desc}</p>
            <div className='flex items-center justify-between mt-20'>
                <button className='bg-green-600 py-1 px-2 text-sm rounded-lg outline-none cursor-pointer'>Mark As Completed</button>
                <button className='bg-red-500 py-1 px-2 text-sm rounded-lg outline-none cursor-pointer'>Mark As Failed</button>
            </div>
        </div>
  )
}

export default AcceptTask