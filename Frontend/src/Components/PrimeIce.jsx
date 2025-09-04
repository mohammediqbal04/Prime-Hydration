import React from 'react'

const PrimeIce = () => {
  return (
    <div>
      {/* Prime Ice Section */}

      <div>
        <p className='max-sm:text-5xl sm:text-5xl md:text-8xl text-center mt-10' style={{ fontFamily: 'Michroma, sans-serif' }}>PRIME ICE</p>

        <div className='grid max-sm:grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2 mt-10
        lg:flex lg:justify-center lg:gap-30'>

          <div className='flex flex-col justify-center items-center'>
            <div>
              <img src='src/assets/Ice1.webp' className='h-65 md:h-60'></img>
            </div>
            
            <p>BLUE ICE</p>
            <p>1500 rs</p>
            <button className='border px-5 py-2 mt-3 font-medium text-sm hover:bg-black hover:text-white hover:border-white'>LEARN MORE</button>
          </div>

          <div className='flex flex-col justify-center items-center'>
            <div>
              <img src='src/assets/Ice2.webp' className='h-65 md:h-60'></img>
            </div>
            
            <p>RED ICE</p>
            <p>1500 rs</p>
            <button className='border px-5 py-2 mt-3 font-medium text-sm hover:bg-black hover:text-white hover:border-white'>LEARN MORE</button>
          </div>

          <div className='flex flex-col justify-center items-center'>
            <div>
              <img src='src/assets/Ice3.webp' className='h-65 md:h-60'></img>
            </div>
            
            <p>ORANGE ICE</p>
            <p>1500 rs</p>
            <button className='border px-5 py-2 mt-3 font-medium text-sm hover:bg-black hover:text-white hover:border-white'>LEARN MORE</button>
          </div>

        </div>

        <div className='flex flex-col justify-center items-center mt-20'>
          <img src='src/assets/threeIce.webp' className='h-120'></img>
          
          <button className='border px-8 py-3 mt-3 font-medium bg-black text-white hover:bg-white hover:text-black'>SHOP HYDRATION</button>
        </div>

      </div>
    </div>
  )
}

export default PrimeIce