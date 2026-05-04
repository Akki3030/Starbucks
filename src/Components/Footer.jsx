import React from 'react'
import logo from '../assets/logo.png'

const Footer = () => {
  return (
    <footer className='py-12 text-white bg-dark'>
      <div className='container mx-auto px-4 sm:px-6 text-center text-gray-400'>
        <div className='flex items-center justify-center mb-4'>
            <img src={logo} alt='Starbucks Logo' className='w-12 md:w-14 cursor-pointer' />
        </div>
        <p>&copy; {new Date().getFullYear()} Starbucks Coffee Company. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
