import React from 'react'
import aboutImg from '../assets/about.jpg'

const About = () => {
  return (
    <section id='about' className='py-20 bg-white px-5 md:px-28'>
      <div className='container mx-auto'>
        <div className='text-center mb-16'>
            <h2 className='text-4xl sm:text-5xl font-bold text-dark mb-4'>About</h2>
            <div className='w-36 h-1 bg-primary mx-auto'></div>
        </div>
        <div className='grid md:grid-cols-2 gap-12 items-center'>
            <div className=''>
                <img src={aboutImg} alt='About Starbucks'  className='rounded-3xl shadow-xl w-full'/>
            </div>
            <div>
                <h3 className='text-3xl font-bold text-dark mb-6'>Our Story</h3>
                <p className='text-gray-600 text-lg mb-6 leading-relaxed'>Our story begins in 1971 along the cobblestone streets of Seattle’s historic Pike Place Market.</p>
                <p className='text-gray-600 text-lg mb-6 leading-relaxed'>Over the next two decades, we would grow to welcome millions of customers each week and become a part of the fabric of tens of thousands of neighborhoods all around the world. </p>
                
                <div className='grid grid-cols-2 gap-6 '>
                    <div className='text-center p-6 bg-green-50 rounded-2xl'>
                        <p className='text-4xl font-bold text-primary'>50+</p>
                        <p className='text-gray-600'>Years Experiences</p>
                    </div>

                    <div className='text-center p-6 bg-green-50 rounded-2xl'>
                        <p className='text-4xl font-bold text-primary'>30+</p>
                        <p className='text-gray-600'>Stores Worldwide</p>
                    </div>

                    <div className='text-center p-6 bg-green-50 rounded-2xl'>
                        <p className='text-4xl font-bold text-primary'>100M+</p>
                        <p className='text-gray-600'>Happy Customers</p>
                    </div>

                    <div className='text-center p-6 bg-green-50 rounded-2xl'>
                        <p className='text-4xl font-bold text-primary'>80+</p>
                        <p className='text-gray-600'>Coffees Served Daily</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  )
}

export default About
