import React from 'react'

const Contact = () => {
  return (
    <section id='contact' className='py-20 bg-gradient-to-br from-primary to-primary-hover text-white px-5 md:px-16 lg:px-28'>
   <div className='container mx-auto'>
<div className='text-center mb-16'>
          <h2 className='text-4xl sm:text-5xl font-bold text-white mb-4'>
            Get in Touch
          </h2>
          <div className='w-36 h-1 bg-white mx-auto mb-4'></div>
          <p className='text-lg text-gray-100'>
            We'd love to hear from you
          </p>
        </div>

        <div className='grid md:grid-cols-2 gap-12'>
          <div>
            <iframe 
            title='Google Map'
            style={{borderRadius: '10px'}}
            width="100%" 
            height="400" 
            src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBVizdQeh3udy11xDc5Ao2YStR2gLc-rfc&amp;q=1%20Grafton%20Street%2C%20Dublin%2C%20Ireland&amp;maptype=roadmap&amp;zoom=14">
            </iframe>
            </div>
            <div>

{/* {CONTACT from} */}
          
              <div className='space-y-6'>
                <div>
                  <input type="text" 
                  placeholder='Your Name'
                  required
className='w-full py-4 px-6 rounded bg-white/10 border border-white/20 text-white placeholder-green-200 focus:outline-none focus:border-white transition duration-300'
                  />
                </div>
                <div>
                  <input type="email" 
                  placeholder='Your email'
                  required
className='w-full py-4 px-6 rounded bg-white/10 border border-white/20 text-white placeholder-green-200 focus:outline-none focus:border-white transition duration-300'
                  />
                </div>
              </div>
              <div>

              <textarea rows={5}
              placeholder='Your Message'
              required
className='w-full mt-4 py-4 px-6 rounded bg-white/10 border border-white/20 text-white placeholder-green-200 focus:outline-none focus:border-white transition resize-none'></textarea>
              </div>
              <button className='w-full bg-white text-primary hover:bg-primary-hover hover:text-white  px-8 py-4 rounded-full font-bold transition text-lg cursor-pointer mt-3'>Send Message</button>
            </div>
        </div>


   </div>
    </section>
  )
}

export default Contact
