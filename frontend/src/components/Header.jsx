// import React from 'react'
// import { assets } from '../assets/assets'
// import { FaArrowRight } from "react-icons/fa";

// const Header = () => {
//   return (
//     <div className='flex flex-col md:flex-row flex-wrap bg-blue-100 rounded-lg px-6 md:px-10 lg:px-20'>
//       {/* left side  */}
//       <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'>
//          <p className='text-3xl md:text-4xl lg:text-5xl text-gray-600 font-semi-bold leading-tight md:leading-tight lg:leading-tight'>
//             Book Appointment with Teachers
//          </p>
//          <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light'>
//             <img className='w-28 ' src={assets.group_profiles} 
//             alt="" />
//             <p>Simply browse through list of teachers and <br className='hidden sm:block'/>
//             schedule your appointment</p>
//          </div>
//          <a href="" className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300 '>
//             Book Appointment
//              <FaArrowRight />
//          </a>
//       </div>

//       {/* right side */}
//       <div className='md:w-1/2 relative'>
//         <img className='w-full md:absolute bottom-0 h-auto rounded-lg ' src={assets.group_profiles} alt="" />
//       </div>
//     </div>
//   )
// }

// export default Header


import React from 'react'
import { assets } from '../assets/assets'
import { FaArrowRight } from "react-icons/fa";

const Header = () => {
  return (
    <div className='flex flex-col md:flex-row bg-blue-100 rounded-lg px-6 md:px-10 lg:px-20'>
      
      {/* Left */}
      <div className='md:w-1/2 flex flex-col justify-center gap-4 py-10'>
        <p className='text-3xl md:text-4xl lg:text-5xl text-gray-600 font-semibold'>
          Book Appointment with Teachers
        </p>

        <div className='flex items-center gap-3 text-gray-700 text-sm'>
          <img className='w-28' src={assets.group_profiles} alt="" />
          <p>
            Simply browse through list of teachers and
            <br className='hidden sm:block' />
            schedule your appointment
          </p>
        </div>

        <a href="#speciality" className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-sm hover:scale-105 transition w-xs'>
          Book Appointment <FaArrowRight />
        </a>
      </div>

      {/* Right */}
      <div className='md:w-1/2'>
        <img
          className='w-full m-5 h-auto rounded-lg'
          src={assets.group_profiles}
          alt=""
        />
      </div>
    </div>
  )
}

export default Header
