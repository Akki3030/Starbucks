import React from 'react'
import { menuItems } from '../modules'

const Menu = () => {
  return (
    <section
      id='menu'
      className='py-20 bg-gradient-to-br from-green-50 to-green-100 px-5 md:px-16 lg:px-28'
    >
      <div className='container mx-auto'>

        {/* Header */}
        <div className='text-center mb-16'>
          <h2 className='text-4xl sm:text-5xl font-bold text-dark mb-4'>
            Our Menu
          </h2>
          <div className='w-36 h-1 bg-primary mx-auto mb-4'></div>
          <p className='text-lg text-gray-600'>
            Fall favorite meets new arrival
          </p>
        </div>

        {/* Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {menuItems.map((item, index) => (
            <div
              key={index}
              className='bg-white rounded-3xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group'
            >
              
              {/* Image */}
              <div className='overflow-hidden'>
                <img
                  src={item.img}
                  alt={item.name}
                  className='h-[220px] w-full object-cover group-hover:scale-105 transition duration-300'
                />
              </div>

              {/* Content */}
              <div className='p-5'>
                <p className='text-sm text-primary font-semibold mb-1'>
                  {item.category}
                </p>

                <h3 className='text-xl font-bold text-dark mb-2'>
                  {item.name}
                </h3>

                <p className='text-gray-600 text-sm mb-4'>
                  {item.description}
                </p>

                {/* Footer */}
                <div className='flex justify-between items-center'>
                  <span className='text-lg font-bold text-primary'>
                    {item.price}
                  </span>

                  <button className='mt-auto cursor-pointer bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded text-sm font-semibold transition'>
                    Add
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Menu