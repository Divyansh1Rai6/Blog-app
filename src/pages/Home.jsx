import React from 'react'
import Write from './Write'
import foodImg from '../assets/food.jpeg'
import sportsImg from '../assets/sports.jpeg'
import relationImg from '../assets/relation.png'
import travelImg from '../assets/travel.png'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navi = useNavigate()
  return (
    <div className='px-4 items-center w-full flex flex-col gap-6 mt-40 mx-auto justify-center'>
      <div className='flex flex-col md:flex-row items-center md:items-start gap-4 p-4 w-full mx-2 max-w-5xl border-2 rounded-2xl border-cyan-300'>
        <img src={foodImg} alt="Food" className=' w-full rounded-xl object-cover md:w-1/2 transition-transform duration-500 hover:scale-105 hover:rotate-1'></img>
        <p className='text-center text-cyan-200 text-3xl w-full  md:w-1/2 md:text-left transition-all duration-700 hover:text-cyan-400'>Discover recipes that are easy, delicious, and made with love. From comfort food classics to fresh new flavors, this is your go-to space for everyday cooking inspiration.</p>
      </div>
      <div className='flex flex-col md:flex-row items-center md:items-start gap-4 p-4 mx-2 max-w-5xl border-2 border-cyan-300 rounded-2xl w-full'>
        <p className='text-center text-cyan-200 text-3xl md:w-1/2 md:text-left transition-all duration-700 hover:text-cyan-400'>From the roar of the stadium to the quiet grind of practice, sports bring us stories of passion, perseverance, and victory. This is where we celebrate every moment.</p>
        <img src={sportsImg} alt="Sports" className='w-full rounded-xl object-cover md:w-1/2 transition-transform duration-500 hover:scale-105 hover:rotate-1'></img>
      </div>
      <div className='flex flex-col md:flex-row items-center md:items-start gap-4 p-4 mx-2 border-2 max-w-5xl border-cyan-300 rounded-2xl w-full'>
          <img src={relationImg} alt="Relationship" className='w-full rounded-xl object-cover md:w-1/2 transition-transform duration-500 hover:scale-105 hover:rotate-1'></img>
          <p className='text-center text-cyan-200 text-3xl md:w-1/2 md:text-left transition-all duration-700 hover:text-cyan-400'>Relationships are built on love, trust, and understanding — but they also need care and effort. Here, we share insights, tips, and stories to help you nurture stronger bonds.</p>
        </div>
        <div className='flex flex-col md:flex-row items-center w-full md:items-start gap-4 p-4 mx-2 border-2 max-w-5xl border-cyan-300 rounded-2xl'>
          <p className='text-center text-cyan-200 text-3xl md:text-left md:w-1/2 transition-all duration-700 hover:text-cyan-400'>Travel is more than reaching a destination — it’s about the stories you collect along the way. Join me as I explore hidden gems, breathtaking landscapes, and unforgettable journeys.</p>
          <img src={travelImg} alt="Travel" className='w-full rounded-xl md:w-1/2 object-cover transition-transform duration-500 hover:scale-105 hover:rotate-1'></img>
        </div>
        <button onClick={() => navi('/write')} className='w-full p-2 m-4 rounded-2xl border-none h-14 bg-cyan-300 text-cyan-900 font-bold text-3xl'>Create Blog</button>
    </div>
  )
}

export default Home
