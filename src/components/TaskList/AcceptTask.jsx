import React from 'react'

const AcceptTask = ({data}) => {
  return (
      <div className='h-full w-75 bg-purple-400 rounded-xl shrink-0 flex flex-col'>
        <div className='flex justify-between p-5 items-center'>
          <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
          <h4 className='text-sm'>{data.taskDate}</h4>
      </div>
        <h2 className='mt-5 px-5 text-2xl font-semibold'>{data.taskTitle}</h2>
        <p className='text-sm px-5 mt-2'>
            {data.taskDescription}
        </p>
        <div className='flex justify-between mt-4 '>
            <button className='bg-green-500 py-1 px-3 text-sm rounded m-5 '>Completed</button>
            <button className='bg-red-500 py-1 px-3 text-sm rounded m-5'>Failed</button>
        </div>
      </div>

  )
}

export default AcceptTask
