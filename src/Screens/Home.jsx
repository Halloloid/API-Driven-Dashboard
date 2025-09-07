import React from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const Home = () => {
  return (
    <div className='w-full grid grid-cols-3 m-5 '>
        <div className='mt-10'>
        <h1 className='flex justify-center ms-30 text-8xl font-bold text-[rgba(75,192,192,1)]'>API Driven Dashboard</h1>
        <h1 className="text-2xl mt-10 ms-28 font-bold leading-snug text-center space-y-4 ">
<span className="block ">Welcome to My Learning Project</span>
  <span className="block text-lg font-normal">
    A practice site built to explore React, APIs, and data visualization.
    Features:
    <ul className="list-disc list-inside mt-2 ">
      <li>Weather Dashboard – live weather updates</li>
      <li>Bitcoin Price Dashboard – real-time crypto prices</li>
    </ul>
  </span>
</h1>

        </div>
      <DotLottieReact
        src="/Dashboard Developer.lottie"
        autoplay
        loop
        className='col-span-2 object-cover'
      />
    </div>
  )
}

export default Home