import React from 'react'
import { blogs } from '../modules'
import { ChevronRight } from 'lucide-react'

const Blog = () => {
  return (
    <section id='blog' className='py-20 px-5 md:px-16 lg:px-28'>
      <div className='container mx-auto'>

        {/* Header */}
        <div className='text-center mb-16'>
          <h2 className='text-4xl sm:text-5xl font-bold text-dark mb-4'>
            Latest from Our Blog
          </h2>
          <div className='w-36 h-1 bg-primary mx-auto mb-4'></div>
          <p className='text-lg text-gray-600'>
            Stories, news and updates
          </p>
        </div>

        {/* Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {blogs.map((blog, index) => (
            <div
              key={index}
              className='bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 group'
            >

              {/* Image */}
              <div className='overflow-hidden'>
                <img
                  src={blog.img}
                  alt={blog.title}
                  className='w-full h-60 object-cover group-hover:scale-105 transition duration-300'
                />
              </div>

              {/* Content */}
              <div className='p-6'>
                <p className='text-sm text-primary font-semibold mb-2'>
                  {blog.date}
                </p>

                <h3 className='text-xl font-bold text-dark mb-3'>
                  {blog.title}
                </h3>

                <p className='text-gray-600 mb-5'>
                  {blog.excerpt}
                </p>

                <button className='flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all cursor-pointer'>
                  Read More
                  <ChevronRight className='w-5 h-5' />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Blog