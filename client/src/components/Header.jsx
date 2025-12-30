import React, { useRef } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext.jsx'

const Header = () => {

  const { setInput, input } = useAppContext()
  const inputRef = useRef()

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setInput(inputRef.current.value)
  }

  const onClear = () => {
    setInput('')
    inputRef.current.value = ''
  }
  return (
    <div className='mx-8 sm:mx-16 xl:mx-24 relative'>
      <div className='text-center mt-20 mb-8'>
        <div className="
        relative inline-flex items-center justify-center gap-3
        px-7 py-2 mb-4
        text-sm text-primary
        bg-primary/10
        border border-primary/30
        rounded-[40px_12px_40px_12px]
        transition-all duration-500 ease-in-out
        hover:translate-y-[-3px]
      ">
          {/* wave layer */}
          <span className="
          absolute inset-0
          rounded-[40px_12px_40px_12px]
          bg-primary/20
          blur-lg opacity-40
          animate-[wave_6s_ease-in-out_infinite]
          -z-10
        "></span>

          <p className="font-medium tracking-wide">
            Express. Connect. Inspire
          </p>

          <img
            src={assets.star_icon}
            className="w-3 animate-[float_3s_ease-in-out_infinite]"
            alt=""
          />
        </div>

        <h1 className='text-2xl sm:text-5xl font-semibold sm:leading-16 text-gray-700'>The <span className='text-primary'>Voice </span>of Many, <br />The Platform for <span className='text-primary'>All</span></h1>
        <p className='my-6 sm:my-8 max-w-2xl m-auto max-sm:text-xs text-gray-500'>"Imagine a blank page that understands you. A space where you can brainstorm, draft, edit, and publish—all on your own terms. This isn't just another blogging site; it's your creative workshop, your digital journal, and your public podium rolled into one. Here, you're free to be messy, profound, curious, or bold. Your ideas don't need to be perfect—they just need to be yours.</p>

        <form onSubmit={onSubmitHandler} className='flex justify-between max-w-lg max-sm:scale-75 mx-auto border border-gray-300 bg-white rounded overflow-hidden' >
          <input ref={inputRef} type="text" placeholder='Search for blogs' required className='w-full pl-4 outline-none' />
          <button className='bg-primary text-white px-8 py-2 m-1.5 rounded hover:scale-105 transition-all cursor-pointer' type='submit'>Search</button>
        </form>

      </div>

      <div className='text-center'>
        {input && <button onClick={onClear} className='border font-light text-xs py-1 px-3 rounded-sm shadow-custom-sm cursor-pointer'>Clear Search</button>}
      </div>
      <img src={assets.gradientBackground} alt="" className='absolute -top-50 -z-1 opacity-50' />
    </div>
  )
}

export default Header