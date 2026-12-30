import React, { useState } from 'react'

const Login = ({handleLogin}) => {


    // console.log(handleLogin)

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    
    
    
    const submitHandler = (e)=>{
        e.preventDefault(e)
        handleLogin(email,password)
        setEmail('')
        setPassword('')
        
    }

  return (
    <div className='flex items-center justify-center h-screen w-screen'>
      <div className='border-2 border-emerald-600 p-20 rounded-xl'>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }} className='flex flex-col items-center justify-center'>
                <input
                value={email}
                 onChange={(e)=>{
                    setEmail(e.target.value)
                    
                 }}
                 required type='email' className='border-2 border-emerald-300 rounded-full py-3 px-5  outline-none bg-transparent placeholder:text-gray-400 ' type="email" placeholder='Enter your email'
                 />

                <input 
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                 }}
                required type='password' className='border-2 border-emerald-300 rounded-full py-3 px-5  outline-none bg-transparent placeholder:text-gray-400 mt-3 ' type="passsword" placeholder='Enter password'
                />
                <button className=' w-full border-2 bg-emerald-400 hover:bg-emerald-500 rounded-full py-2 px-8 text-white outline-none placeholder:text-white mt-7 border-none '>Log In</button>
            </form>
      </div>
    </div>
  )
}

export default Login