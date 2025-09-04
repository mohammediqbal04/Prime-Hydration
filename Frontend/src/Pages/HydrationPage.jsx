import React, { useState } from 'react'
import { assets } from '../assets/assets'

const HydrationPage = () => {
const hydration = [
  { id: 16, label: 'KSI THE NIGHTMARE', src: assets.prime16, Price: '1500 rs' },
  { id: 1, label: 'PRIME COLLECTOR', src: assets.prime1, Price: '1500 rs' },
  { id: 2, label: 'SOURNOVA', src: assets.prime2, Price: '1500 rs' },
  { id: 3, label: 'FUTURE FREEZE', src: assets.prime3, Price: '1500 rs' },
  { id: 4, label: 'ICE POP', src: assets.prime4, Price: '1500 rs' },
  { id: 5, label: 'CHERRY FREEZE', src: assets.prime5, Price: '1500 rs' },
  { id: 6, label: 'BERRY FREEZE', src: assets.prime6, Price: '1500 rs' },
  { id: 7, label: 'STRAWBERRY BANANA', src: assets.prime7, Price: '1500 rs' },
  { id: 8, label: 'PRIME X UFC', src: assets.prime8, Price: '1500 rs' },
  { id: 9, label: 'META MOON', src: assets.prime9, Price: '1500 rs' },
  { id: 10, label: 'X', src: assets.prime10, Price: '1500 rs' },
  { id: 11, label: 'STRAWMELON', src: assets.prime11, Price: '1500 rs' },
  { id: 12, label: 'BLUE RASPBERRY', src: assets.prime12, Price: '1500 rs' },
  { id: 13, label: 'LEMON LIME', src: assets.prime13, Price: '1500 rs' },
  { id: 14, label: 'TROPICAL PUNCH', src: assets.prime14, Price: '1500 rs' },
  { id: 15, label: 'LEMONADE', src: assets.prime15, Price: '1500 rs' },
];

  return (
    <div>
      <div>
        <img src={assets.hydrationhero} alt="Hydration Hero" className="w-full h-full"/>
      </div>  

      <div className='grid grid-cols-2 md:grid-cols-3 gap-4 p-4 mt-10'>
        {hydration.map((product) => (
          <div key={product.id} className="flex flex-col justify-center items-center">
            <img src={product.src} alt={product.label} className="h-65"/>
            <p className='mt-2'>{product.label}</p>
            <p>{product.Price}</p>
            <button className='border px-5 py-2 mt-3 font-medium text-sm hover:bg-black hover:text-white hover:border-white rounded'>
              LEARN MORE
            </button>
          </div>
        ))}
      </div>  
    </div>
  )
}

export default HydrationPage
