import React from 'react'
import { IoLogoInstagram } from "react-icons/io5";
import { BsTwitterX } from "react-icons/bs";
import { SiThreads } from "react-icons/si";

const Card = (props) => {
  return (
    <div className='h-[32rem] w-[25rem] bg-white rounded-3xl p-2'>

      <div className='h-[30%] w-full bg-blue-400 rounded-3xl overflow-hidden'>
        <img src={`${props.cover}`} alt="" className='h-[100%] w-[100%] object-center  ' />
      </div>


      <div className='h-[60%] w-full text-zinc-800 mt-1 rounded-3xl relative flex flex-col items-center'>

        <div className='h-[120px] w-[120px] bg-yellow-300 rounded-full border-4 border-white -mt-16'>
          <img src={`${props.profile}`} alt="" className='h-full w-full rounded-full object-cover object-top mask-radial-at-top' />
        </div>

        <h1 className='mt-4 text-3xl font-bold'>{props.Name}</h1>
        <p className='text-center px-4 mt-4 '>
          {props.title}
        </p>
        <div className='w-full h-[8rem] bg-white px-4 py-3 flex flex-col items-center justify-center mt-3 border-2 border-zinc-200 rounded-3xl font-bold text-black'>
          
          <div className='flex gap-16 text-2xl'>
            <h1>{props.Likes}K</h1>
            <h1>{props.post}</h1>
            <h1>{props.view}</h1>
          </div>
          <div className='flex gap-25 text-1xl mx-3 font-mono text-zinc-400 '>
            <h4>Likes</h4>
            <h4 className='-mx-2'>Posts</h4>
            <h4>Views</h4>
          </div>


          
        </div>


      </div>

      <div className='h-[10%] w-full text-zinc-900 rounded-2xl mt-2 text-3xl flex justify-center items-center gap-28 mb-1'>
        <a href=""><IoLogoInstagram /></a>
        <a href=""><BsTwitterX /></a>
        <a href=""><SiThreads /></a>




      </div>

    </div>
  )
}

export default Card

