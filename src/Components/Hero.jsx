import React from 'react'
import HeroBg from '../assets/hero.png'
const Hero = () => {
  return (
    <section id='home' className='flex min-h-screen bg-gradient-to-br from-green-50 to-green-100 justify-center items-center px-5 md:px-28' >
      <div className='container mx-auto w-full ms-0pt-0 pt-32'>
        <div className='flex md:flex-row flex-col items-center gap-20'>
            <div className='md:w-1/2 w-full '>
                <h1 className='text-4xl sm:text-5xl font-bold md:text-7xl text-dark mb-6 '>It's not just coffee <span className='text-primary'>It's Starbucks</span></h1>
                <p className='text-lg sm:text-xl text-gray-600 mb-8'>Detail your coffee sourcing, roasting process, and product quality. Fabula Coffee emphasizes lab-tested, low-acid, single-origin Arabica beans grown at high altitudes for superior flavor. Including such details builds trust and showcases expertise.</p>
                <div className='flex flex-col sm:flex-row gap-4 '>
                    <button className='px-6 py-2 bg-primary text-white text-md font-medium hover:bg-primary-hover transition cursor-pointer hover:font-semibold rounded'>Order Now</button>
                    <button className='border-2 border-primary px-6 py-2 text-primary hover:bg-primary hover:text-white rounded transition font-semibold cursor-pointer'>Explore Menu</button>
                </div>
            </div>
            <div className='relative'>
    <img src={HeroBg} alt='Hero Coffee' className='w-full md:w-[500px]' />
</div>

        </div>
      </div>
    </section>
  )
}

export default Hero
