import React, { useState } from 'react'


const Login = ({handleLogin}) => {
  // console.log(props)


  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    // console.log("Form Submitted")
    // console.log("Email is ", email)
    // console.log("Password is", password)
    handleLogin(email , password)
    setEmail("")
    setPassword("")

  }

  return (
    <div className='flex items-center justify-center h-screen w-screen'>
      <div className='border-2 border-emerald-600 p-20 rounded-2xl'>
        <form
          onSubmit={(e) => {
            submitHandler(e)
          }}
          className='flex flex-col items-center justify-center' >
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            required className='border-2 outline-none bg-transparent border-emerald-600 rounded-full py-2 px-6 text-xl text-white  placeholder:text-gray-400 ' type="email" placeholder='Enter Your Email' />
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            required className='border-2 mt-3 outline-none bg-transparent border-emerald-600 rounded-full py-2 px-6 text-xl text-white placeholder:text-gray-400' type="password" placeholder='Enter Your Password' />
          <button className='mt-5 outline-none border-none bg-emerald-600 rounded-full py-2 px-6 text-xl text-white w-[277.6px] h-[47.2px] placeholder:text-gray-400 ' >Log In</button>
        </form>
      </div>
    </div>
  )
}

export default Login