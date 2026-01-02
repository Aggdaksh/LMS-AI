import React from 'react'
import about from "../assets/about.jpg"
import VideoPlayer from './VideoPlayer'
import { TfiLayoutLineSolid } from "react-icons/tfi";
import { BiSolidBadgeCheck } from "react-icons/bi";
function About() {
  return (
    <div className='w-screen lg:h-[70vh] min-h-[50vh] flex flex-wrap items-center justify-center gap-2 mb-7.5'>
        <div className='lg:w-[40%] md:w-[80%] w-full h-full flex  items-center justify-center relative' >
            <img src={about} className='w-[80%] h-[90%] rounded-lg ' alt="" />
            <VideoPlayer />

        </div>
        <div className='lg:w-[50%] md:w-[70%] w-full h-full flex  items-start justify-center flex-col px-8.75 md:px-20' >
          <div className='flex text-[18px] items-center justify-center gap-5'>About Us <TfiLayoutLineSolid  className='w-10 h-10'/> </div>
          <div className='md:text-[45px] text-[35px] font-semibold'>We Are Maximize Your Learning Growth</div>
          <div className='text-[15px] '>We provide a modern Learning Management System to simplify online education, track progress, and enhance student-instructor collaboration efficiently.</div>
          <div className=' w-full lg:w-[60%]'>
            <div className='flex items-center justify-between  mt-10'>
              <div className='flex items-center justify-center gap-2.5'><BiSolidBadgeCheck className='w-5 h-5'/>Simplified Learning</div>
              <div className='flex items-center justify-center gap-2.5'><BiSolidBadgeCheck className='w-5 h-5'/>Expert Trainers</div> 
            </div>
            <div className='flex items-center justify-between mt-5 '>
              <div className='flex items-center justify-center gap-2.5'><BiSolidBadgeCheck className='w-5 h-5'/>Big Experience</div>
              <div className='flex items-center justify-center gap-2.5'><BiSolidBadgeCheck className='w-5 h-5'/>Lifetime Access</div>

            </div>
          </div>
        </div>
      
    </div>
  )
}

export default About
