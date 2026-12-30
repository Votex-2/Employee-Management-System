import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex mt-10 screen justify-between gap-5'>
      <div className='w-[45%] bg-red-500 rounded-xl py-6 px-9'>
        <h2 className='text-2xl font-semibold'>{data.taskNumber.active}</h2>
        <h3 className='tetx-xl font-medium'>New Task</h3>
      </div>
      <div className='w-[45%] bg-blue-500 rounded-xl py-6 px-9'>
        <h2 className='text-2xl font-semibold'>{data.taskNumber.newTask}</h2>
        <h3 className='tetx-xl font-medium'>Completed Task</h3>
      </div>
      <div className='w-[45%] bg-green-500 rounded-xl py-6 px-9'>
        <h2 className='text-2xl font-semibold'>{data.taskNumber.completed}</h2>
        <h3 className='tetx-xl font-medium'>Accepted Task</h3>
      </div>
      <div className='w-[45%] bg-yellow-500 rounded-xl py-6 px-9'>
        <h2 className='text-2xl font-semibold'>{data.taskNumber.failed}</h2>
        <h3 className='tetx-xl font-medium'>Failed Task</h3>
      </div>
      
      
    </div>
  )
}

export default TaskListNumbers