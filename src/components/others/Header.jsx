import React, { useState } from 'react'

const Header = ({ username, changeUser }) => {
  
  // const [username , setUsername] = useState('')

  // if(!data){
  //   setUsername('Admin')
  // }else{
  //   setUsername(data.firstname)
  // }


  const logOut = () =>{
    localStorage.setItem('loggedInUser' , '')
    // console.log(props.changeUser)
    changeUser(null)
    // window.location.reload()
  }

  return (
    <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-medium'>Hello <br /> <span className='font-semibold text-3xl'>{username ? username : "Admin"} 👋</span></h1>
        <button onClick={logOut} className='py-3 px-6 bg-emerald-600 rounded-2xl outline-none text-lg font-medium'>Log Out</button>
    </div>
  )
}

export default Header