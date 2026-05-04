import React from 'react'
import { reviews } from '../modules'
import { Star } from 'lucide-react'

const Review = () => {
  return (
    <section
      id='review'
      className='py-20 bg-gradient-to-br from-green-50 to-green-100 px-5 md:px-16 lg:px-28'
    >
      <div className='container mx-auto'>

        {/* Header */}
        <div className='text-center mb-16'>
          <h2 className='text-4xl sm:text-5xl font-bold text-dark mb-4'>
            Customer Reviews
          </h2>
          <div className='w-36 h-1 bg-primary mx-auto mb-4'></div>
          <p className='text-lg text-gray-600'>
            What our customers say about us
          </p>
        </div>

        {/* Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {reviews.map((review, index) => (
            <div
  key={index}
  className='bg-white p-6 rounded-3xl shadow-md hover:shadow-xl transition duration-300'
>

  {/* Stars */}
  <div className='flex mb-4'>
    {[...Array(Math.max(0, Math.floor(Number(review.rating))))].map((_, i) => (
      <Star
        key={i}
        className='w-5 h-5 text-yellow-400 fill-yellow-400'
      />
    ))}
  </div>

  {/* Comment */}
  <p className='text-gray-600 mb-6 leading-relaxed'>
    {review.comment}
  </p>

  {/* User */}
  <div className='flex justify-between items-center'>
    <p className='font-semibold text-dark'>
      {review.name}
    </p>
    <p className='text-sm text-gray-500'>
      {review.date}
    </p>
  </div>

</div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Review