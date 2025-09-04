import React from 'react';

const Energy = () => {
  const energy = [
    { src: 'src/assets/energy1.webp', label: 'ICE POP' },
    { src: 'src/assets/energy2.webp', label: 'STRAWMELON' },
    { src: 'src/assets/energy3.webp', label: 'ORANGE MANGO' },
    { src: 'src/assets/energy4.webp', label: 'TROPICAL PUNCH' },
    { src: 'src/assets/energy5.webp', label: 'LEMON LIME' },
  ]
  return (
    <div className='overflow-x-hidden px-4'>
      <p
        className='text-5xl md:text-8xl text-center mt-10'
        style={{ fontFamily: 'Michroma, sans-serif' }}
      >
        ENERGY
      </p>

      {/* Energy Items Grid */}
      <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-10'>
          { energy.map((item, index) => (
            <div key={index} className='flex flex-col justify-center items-center'>
              <img src={item.src} className='h-65 md:h-50' alt={item.label} />
              <p className='mt-2'>{item.label}</p>
              <p>1000 rs</p>
              <button className='border px-5 py-2 mt-3 font-medium text-sm hover:bg-black hover:text-white hover:border-white'>
                LEARN MORE
              </button>
            </div>   
          )
        )}
      </div>
    </div>
  );
};

export default Energy;
