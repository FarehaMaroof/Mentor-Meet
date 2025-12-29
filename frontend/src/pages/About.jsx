import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>

      {/* Heading */}
      <div className='text-center text-2xl pt-10 text-[#707070]'>
        <p>ABOUT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      {/* About Section */}
      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img
          className='w-full md:max-w-[360px]'
          src={assets.group_profiles}
          alt="About MentorMeet"
        />

        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>
            Welcome to MentorMeet, a dedicated platform designed to connect students
            with experienced and qualified teachers. We understand how important it
            is to find the right mentor who can guide, motivate, and support students
            throughout their learning journey.
          </p>

          <p>
            MentorMeet is committed to enhancing education through smart technology.
            Our platform makes it easy to explore teachers by subject, book sessions,
            and manage learning schedules effortlessly. Whether you are preparing for
            exams, improving skills, or exploring new subjects, MentorMeet is here to
            help you succeed.
          </p>

          <b className='text-gray-800'>Our Vision</b>

          <p>
            Our vision at MentorMeet is to make quality education accessible to
            everyone. We aim to bridge the gap between students and teachers by
            creating a seamless, flexible, and personalized learning experience for
            learners of all levels.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className='text-xl my-4'>
        <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>EFFICIENCY:</b>
          <p>
            Simple and fast scheduling of teacher sessions that fit your study routine.
          </p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>CONVENIENCE:</b>
          <p>
            Learn from a wide network of trusted teachers across multiple subjects.
          </p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>PERSONALIZATION:</b>
          <p>
            Get personalized teacher recommendations and learning paths based on your goals.
          </p>
        </div>
      </div>

    </div>
  )
}

export default About
