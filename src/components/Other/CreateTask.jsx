import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData , setUserData] = useContext(AuthContext)

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')


  // const [newtask, setNewTask] = useState({})
  


  
const submitHandler = (e) => {
  e.preventDefault()
  if (!userData) return

  const newTask = {
    taskTitle,
    taskDescription,
    taskDate,
    category,
    active: false,
    newTask: true,
    failed: false,
    completed: false
  }

  const employeeExists = userData.some(
    (elem) => elem.firstName === assignTo
  )

  if (!employeeExists) {
    alert('Employee not found!')
    return
  }

  setUserData((prevData) =>
    prevData.map((elem) => {
      if (elem.firstName === assignTo) {
        return {
          ...elem,
          tasks: [...elem.tasks, newTask],
          taskNumber: {
            ...elem.taskNumber,
            newTask: elem.taskNumber.newTask + 1
          }
        }
      }

      return elem
    })
  )

  setTaskTitle('')
  setCategory('')
  setAssignTo('')
  setTaskDate('')
  setTaskDescription('')
}


  return (
    <div>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }} className="flex flex-wrap items-start justify-between w-full mt-5">

          <div className="w-[40%] gap-3 flex flex-col">

            <div className="flex flex-col ">
              <h3 className="text-lg">Task Title</h3>
              <input value={taskTitle} onChange={(e)=>{
                setTaskTitle(e.target.value)
              }} className="w-full border-2 outline-none bg-transparent border-gray-500  rounded px-2 py-1 "  type="text" placeholder="Make a UI design"/>
            </div>


            <div>
              <h3 className='text-lg'>Date</h3>
              <input value={taskDate} onChange={(e)=>{
                setTaskDate(e.target.value)
              }} className="w-full border-2 outline-none bg-transparent border-gray-500 rounded px-2 py-1 "  type="date" />
            </div>

            <div>
              <h3 className='text-lg'>Assign To</h3>
              <input value={assignTo} onChange={(e)=>{
                setAssignTo(e.target.value)
              }} className="w-full border-2 outline-none bg-transparent border-gray-500 rounded px-2 py-1 "  type="text" placeholder="employee name" />
            </div>

            <div>
              <h3 className='text-lg'>Category</h3>
              <input value={category} onChange={(e)=>{
                setCategory(e.target.value)
              }} className="w-full border-2 outline-none bg-transparent border-gray-500 rounded px-2 py-1 "  type="text" placeholder="design,dev,etc" />
            </div>
          </div>

          <div className="w-[40%] flex flex-col">
            <h3 className='text-lg'>Description</h3>
            <div className="flex flex-col gap-3">
              <textarea value={taskDescription} onChange={(e)=>{
                setTaskDescription(e.target.value)
              }} name="" id="" className="border-2 outline-none border-gray-500 rounded p-2 w-full h-50"></textarea>
                <button className="bg-green-500 rounded tetx-lg hover:bg-emerald-600 p-2">Create Task</button>
            </div>
          </div>

        </form>
      </div>
  )
}

export default CreateTask