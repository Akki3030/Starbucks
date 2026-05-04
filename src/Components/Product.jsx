import React from 'react'
import { products } from '../modules'

const Product = () => {
  return (
    <section id='product' className='py-20 px-5 md:px-16 lg:px-28'>
      <div>
        <div className='text-center mb-16'>
          <h2 className='text-4xl sm:text-5xl font-bold text-dark mb-4'>
           Coffee at Home
          </h2>
          <div className='w-36 h-1 bg-primary mx-auto'></div>
          <p className='text-xl text-gray-600'>
            Bring the Starbucks to your home
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-4 gap-8'>
          {products.map((product, index) => (
            <div
              key={index}
              className='bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-3xl hover:shadow-xl transition group'
            >
              <div className='mb-6 group-hover:scale-105 transition'>
                <img
                  src={product.img}
                  className='h-[300px] w-full object-cover rounded-2xl'
                />
              </div>

              <p className='text-sm text-primary font-semibold mb-2'>
                {product.type}
              </p>

              <h3 className='text-xl font-bold text-dark'>
                {product.name}
              </h3>

              <p className='text-gray-600 mb-4'>
                {product.description}
              </p>

              <div className='flex justify-between items-center'>
                <span className='text-2xl font-bold text-primary'>
                  {product.price}
                </span>

                <button className='bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded font-semibold transition cursor-pointer'>
                  Buy
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Product