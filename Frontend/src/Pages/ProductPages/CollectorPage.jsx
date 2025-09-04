import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { assets } from "../../assets/assets";
import { FaStar } from "react-icons/fa";

const SournovaPage = () => {
  const images = [assets.collector1, assets.collector2];
  const [currentImage, setCurrentImage] = useState(0);
  const [direction, setDirection] = useState(0);

  const prevImage = () => {
    setDirection(-1);
    setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setDirection(1);
    setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div>
      <div className="flex max-sm:flex-col md:flex-row md:justify-center md:items-start gap-10 px-5">
        {/* Image Slider */}
        <div className="relative w-full max-w-[600px] aspect-[4/3] mt-10 h-110 md:h-130 overflow-hidden">
          <AnimatePresence initial={false} custom={direction}>
            <motion.img
              key={currentImage}
              src={images[currentImage]}
              alt="Collector"
              className="absolute inset-0 w-full h-full object-cover"
              custom={direction}
              initial={{ x: direction > 0 ? 300 : -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -300 : 300, opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          </AnimatePresence>

          {/* Buttons */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-4">
            <button
              onClick={prevImage}
              className="px-4 py-2 rounded-xl bg-white shadow cursor-pointer"
            >
              ⬅
            </button>
            <button
              onClick={nextImage}
              className="px-4 py-2 rounded-xl bg-white shadow cursor-pointer"
            >
              ➡
            </button>
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col max-sm:items-center md:mt-10" style={{ fontFamily: "Michroma, sans-serif" }}>
          <h2 className="text-lg font-bold">Prime Collector Series</h2>
          <p className="mt-2 text-xs">HYDRATION</p>
          <p className="text-xs mt-1">1500 rs </p>
          <div className="flex gap-1 mt-6 text-xs font-semibold">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            <p>4 Reviews</p>
          </div>

          <button className="border p-3 w-80 mt-10 font-semibold hover:bg-black hover:text-white">
            Add To Cart
          </button>
          <hr className="w-full mt-10 text-gray-300" />

          <span className="mt-10 text-sm w-100" style={{ fontFamily: "Arial, sans-serif" }}>
            <p>
              Our Hydration Exhibition is open — Collect and enter codes from Collector Series bottle caps to unlock trophies inspired by your legendary passions. Score exclusive merch and go all in for the $1 MILLION USD* prize.
            </p>
              <br />
            <p>
              Promotion open to legal residents of US, Canada, Mexico, Australia, UK, France, Germany and South Africa, 16+. Codes must be redeemed by August 1, 2025. Codes available while supplies last. Prize award subject to verification. Prize awarded in USD. For Official Rules, including odds of obtaining rare code, and currency conversions visit our official rules page⁠. Void where prohibited.
            </p>
              <br />
            <p>*To be split equally among multiple verified winners (if applicable).</p>
            </span>
          </div>
        </div>
        {/* Product Grid */}
        <div className="flex justify-center mt-20 font-semibold" style={{ fontFamily: "Michroma, sans-serif" }}>
          <h1>OTHER FLAVOURS</h1>
        </div>

        <div className="grid md:grid-cols-4 gap-6 max-sm:grid-cols-2 mt-5">
          <div className="flex flex-col items-center">
            <img src={assets.prime8} alt="Prime x UFC" className="h-60 object-cover" />
            <p className="text-xs font-semibold" style={{ fontFamily: "Michroma, sans-serif" }}>PRIME x UFC</p>
            <p className="text-sm mt-1">1500 rs</p>
            <button className="border p-2 w-32 text-xs mt-3 bg-black text-white">ADD TO CART</button>
          </div>

          <div className="flex flex-col items-center">
            <img src={assets.prime10} alt="Prime x UFC" className="h-60 object-cover" />
            <p className="text-xs font-semibold" style={{ fontFamily: "Michroma, sans-serif" }}>PRIME x UFC</p>
            <p className="text-sm mt-1">1500 rs</p>
            <button className="border p-2 w-32 text-xs mt-3 bg-black text-white">ADD TO CART</button>
          </div>

          <div className="flex flex-col items-center">
            <img src={assets.prime11} alt="Prime x UFC" className="h-60 object-cover" />
            <p className="text-xs font-semibold" style={{ fontFamily: "Michroma, sans-serif" }}>PRIME x UFC</p>
            <p className="text-sm mt-1">1500 rs</p>
            <button className="border p-2 w-32 text-xs mt-3 bg-black text-white">ADD TO CART</button>
          </div>

          <div className="flex flex-col items-center">
            <img src={assets.prime4} alt="Prime x UFC" className="h-60 object-cover" />
            <p className="text-xs font-semibold" style={{ fontFamily: "Michroma, sans-serif" }}>PRIME x UFC</p>
            <p className="text-sm mt-1">1500 rs</p>
            <button className="border p-2 w-32 text-xs mt-3 bg-black text-white">ADD TO CART</button>
          </div>
        </div>
    </div>
  );
};

export default SournovaPage;
