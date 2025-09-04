import { assets } from '../assets/assets';

const Hero = () => {
  return (
    <div className="w-full">
      {/* Mobile Hero */}
      <div className="relative block md:hidden">
        <img src={assets.hero1} alt="Hero Mobile" className="w-full object-cover" />
        <button className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-white text-black border border-black px-6 py-3 font-semibold overflow-hidden group">
          <span className="relative z-20 transition-colors duration-500 group-hover:text-white">
            Shop Now
          </span>
          <span className="absolute left-0 top-0 h-full w-0 bg-black transition-all duration-500 ease-in-out group-hover:w-full z-10"></span>
        </button>
      </div>

      {/* Desktop Hero */}
      <div className="relative hidden md:block">
        <img src={assets.hero} alt="Hero Desktop" className="w-full object-cover" />
        <button className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-white text-black border border-white px-12 py-3 font-semibold overflow-hidden group">
          <span className="relative z-20 transition-colors duration-500 group-hover:text-white">
            Shop Now
          </span>
          <span className="absolute left-0 top-0 h-full w-0 bg-black transition-all duration-500 ease-in-out group-hover:w-full z-10"></span>
        </button>
      </div>
    </div>
  );
};

export default Hero;
