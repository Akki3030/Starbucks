import React, { useState } from 'react'
import logo from '../assets/logo.png'
import {X, Menu} from 'lucide-react'
const Headers = () => {

const [isMenuOpen, SetIsMenuOpen] = useState(false);

  return (
    <nav className='fixed top-0 w-full bg-white z-50 px-5 md:px-28 shadow'>
      <div className='container mx-auto flex justify-between items-center h-20'>
        <div>
<img src={logo} alt="" className='w-12 md:w-14 cursor-pointer ' />
        </div>

        {/* {Desktop Menu} */}

<div className='hidden md:flex space-x-6 '>
  <a href='#home' className='text-gray-700 hover:text-primary hover:font-medium transition'>Home</a>
  <a href='#about'className='text-gray-700 hover:text-primary hover:font-medium transition'>About</a>
  <a href='#menu'className='text-gray-700 hover:text-primary  hover:font-medium transition'>Menu</a>
  <a href='#product'className='text-gray-700 hover:text-primary  hover:font-medium transition'>Product</a>
  <a href='#review'className='text-gray-700 hover:text-primary  hover:font-medium transition'>Review</a>
  <a href='#blog'className='text-gray-700 hover:text-primary hover:font-medium transition'>Blogs</a>
  <a href='#contact'className='text-gray-700 hover:text-primary  hover:font-medium transition'>Contact</a>
</div>

{/* {Mobile Menu Button } */}
<button className='md:hidden text-gray-700 cursor-pointer' onClick={() => SetIsMenuOpen(!isMenuOpen)} >
  {isMenuOpen ? <X className='w-6 h-6'/> : <Menu  className='w-6 h-6'/>}
</button>
      </div>

{/* {Mobile menu} */}

{isMenuOpen && 
  <div className='md:hidden pb-4'>
    <a href='#home' className='py-2 block  text-gray-700 hover:text-primary hover:font-medium transition'>Home</a>
  <a href='#about'className='py-2 block text-gray-700 hover:text-primary hover:font-medium transition'>About</a>
  <a href='#menu'className='py-2 block text-gray-700 hover:text-primary  hover:font-medium transition'>Menu</a>
  <a href='#product'className='py-2 block text-gray-700 hover:text-primary  hover:font-medium transition'>Product</a>
  <a href='#review'className='py-2 block text-gray-700 hover:text-primary  hover:font-medium transition'>Review</a>
  <a href='#blog'className='py-2 block text-gray-700 hover:text-primary hover:font-medium transition'>Blogs</a>
  <a href='#contact'className='py-2 block text-gray-700 hover:text-primary  hover:font-medium transition'>Contact</a>
  </div>
}
    </nav>
  )
}

export default Headers
