import React from 'react'
import logo from '../assets/images/Logo.png'

function Login() {
  return (
    <div className='bg-white flex flex-row h-150 w-275'>
      <div className='flex right-1 flex-col  bg-[#d93232] text-white w-1/2'>
        <div className='w-60'>
          <img src={logo} alt="Rechat logo" className="" />
        </div>
        <div className='px-10'>
          <h3 className='py-5 text-5xl font-bold'>Welcome !</h3>
          <p className='px-1 text-sm'>
            Connect with friends, share your favourite
            moments, discover new people, and create
            memories together.
          </p>
        </div>
      </div>
      <div className='flex justify-center items-center p-4'>
        <form action="">
          <h1>Sign In</h1>
          <div className='my-4'>
            <label htmlFor="" className='font-bold'>Email </label>
            <input type="email" className='block border' />
          </div>
          <div className='my-4'>
            <label htmlFor="" className='font-bold'>Password </label>
            <input type="password" className='block border' />
          </div>

        </form>
      </div>
    </div>
  )
}

export default Login
