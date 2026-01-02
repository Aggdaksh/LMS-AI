import React from 'react'
import { MdCastForEducation } from "react-icons/md";
import { SiOpenaccess } from "react-icons/si";
import { FaSackDollar } from "react-icons/fa6";
import { BiSupport } from "react-icons/bi";
import { FaUsers } from "react-icons/fa";
function Logos() {
  return (
    <div className='w-screen min-h-22.5  flex items-center justify-center flex-wrap gap-4 md:mb-12.5 '>
        <div className='flex items-center justify-center gap-2  px-5 py-3   rounded-3xl bg-gray-200 cursor-pointer'>
            <MdCastForEducation className='w-8.75 h-8.75 fill-[#03394b]' />
            <span className='text-[#03394b]'>20k+ Online Courses</span>
        </div>
        <div className='flex items-center justify-center gap-2  px-5 py-3   rounded-3xl bg-gray-200 cursor-pointer'>
            <SiOpenaccess className='w-7.5 h-7.5 fill-[#03394b]' />
            <span className='text-[#03394b]'>Lifetime Access</span>
        </div>
        <div className='flex items-center justify-center gap-2  px-5 py-3   rounded-3xl bg-gray-200 cursor-pointer'>
            <FaSackDollar className='w-7.5 h-7.5 fill-[#03394b]' />
            <span className='text-[#03394b]'>Value For Money</span>
        </div>
        <div className='flex items-center justify-center gap-2  px-5 py-3  rounded-3xl bg-gray-200 cursor-pointer'>
            <BiSupport className='w-8.75 h-8.75 fill-[#03394b]' />
            <span className='text-[#03394b]'>Lifetime Support</span>
        </div>
        <div className='flex items-center justify-center gap-2  px-5 py-3   rounded-3xl bg-gray-200 cursor-pointer'>
            <FaUsers className='w-8.75 h-8.75 fill-[#03394b]' />
            <span className='text-[#03394b]'>Community Support</span>
        </div>
      
    </div>
  )
}

export default Logos
