import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = (e) => {

  const [userData , setUserData] = useContext(AuthContext)


  return (
    <div className='bg-[#1c1c1c] p-5 mt-5 rounded '>
      <div className='bg-red-600 mb-2 py-2 px-4  flex justify-between rounded'>
        <h2 className='w-1/5 font-medium text-lg '>Employee Name</h2>
        <h3 className='w-1/5 font-medium text-lg '>New Task</h3>
        <h5 className='w-1/5 font-medium text-lg '>Active task</h5>
        <h5 className='w-1/5 font-medium text-lg '>Completed</h5>
        <h5 className='w-1/5 font-medium text-lg '>Failed</h5>
      </div>
      
      <div className='overflow-auto'>
        {userData.map(function(elem,idx){
        return <div key={idx} className=' border-2 border-emerald-300 mb-2 py-2 px-4  flex justify-between rounded'>
        <h2 className='w-1/5 font-medium text-lg  text-white'>{elem.firstName}</h2>
        <h3 className='w-1/5 font-medium text-lg  text-blue-600'>{elem.taskNumber.active}</h3>
        <h5 className='w-1/5 font-medium text-lg  text-yellow-400'>{elem.taskNumber.newTask}</h5>
        <h5 className='w-1/5 font-medium text-lg  text-white'>{elem.taskNumber.completed}</h5>
        <h5 className='w-1/5 font-medium text-lg  text-red-600'>{elem.taskNumber.failed}</h5>
      </div>
      })}
      </div>
      

      
    </div>
  )
}

export default AllTask