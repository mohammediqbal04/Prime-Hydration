import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Hydration = () => {
  const navigate = useNavigate();

  const products = [
    { id: 6, name: 'KSI THE NIGHTMARE', price: '1500 rs', image: 'src/assets/prime16.webp' },
    { id: 1, name: 'PRIME COLLECTOR', price: '1500 rs', image: 'src/assets/prime1.webp' },
    { id: 2, name: 'SOURNOVA', price: '1500 rs', image: 'src/assets/prime2.webp' },
    { id: 3, name: 'FUTURE FREEZE', price: '1500 rs', image: 'src/assets/prime3.webp' },
    { id: 4, name: 'ICE POP', price: '1500 rs', image: 'src/assets/prime4.webp' },
    { id: 5, name: 'CHERRY FREEZE', price: '1500 rs', image: 'src/assets/prime5.webp' },
  ];

  return (
    <div>
      <p className='max-sm:text-5xl sm:text-5xl md:text-8xl text-center mt-10' style={{ fontFamily: 'Michroma, sans-serif' }}>
        HYDRATION
      </p>

      <div className='grid max-sm:grid-cols-2 max-md:grid-cols-3 lg:grid-cols-6 gap-2'>
        {products.map((product) => (
          <div key={product.id} className='flex flex-col justify-center items-center'>
            
            <img src={product.image} 
            className='h-65 md:h-50 cursor-pointer' 
            alt={product.name} 
            onClick={() => {
              if (product.id === 1) navigate('/products/collectorpage');
              if(product.id === 2) navigate('/products/sournovapage');
              if(product.id === 3) navigate('/products/futurefreeze');
              if(product.id === 4) navigate('/products/icepop');
              if(product.id === 5) navigate('/products/cherryfreeze');
              if(product.id === 6) navigate('/products/berryfreeze');
            }}/>

            <p className='ml-2'>{product.name}</p>

            <p>{product.price}</p>

            <button className='border px-5 py-2 mt-3 font-medium text-sm hover:bg-black hover:text-white hover:border-white cursor-pointer' onClick={() => {
              if (product.id === 1) navigate('/products/collectorpage');
              if(product.id === 2) navigate('/products/sournovapage');
              if(product.id === 3) navigate('/products/futurefreeze');
              if(product.id === 4) navigate('/products/icepop');
              if(product.id === 5) navigate('/products/cherryfreeze');
              if(product.id === 6) navigate('/products/berryfreeze');
            }}>
              LEARN MORE
            </button>
          </div>
        ))}
      </div>

      <div className='flex flex-col justify-center items-center mt-20'>
        <img src='src/assets/fivePrime.webp' className='h-120' alt='Hydration Banner' />
        <button className='border px-8 py-3 mt-3 font-medium cursor-pointer bg-black text-white hover:bg-white hover:text-black' onClick={() => navigate('/products/hydration')}> 
          SHOP HYDRATION
        </button>
      </div>
    </div>
  );
};

export default Hydration;
