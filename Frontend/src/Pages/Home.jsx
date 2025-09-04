import React from 'react'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import Hydration from '../Components/Hydration'
import Footer from '../Components/Footer'
import PrimeIce from '../Components/PrimeIce'
import Energy from '../Components/Energy'

const Home = () => {
  return (
    <div>
      <Hero />
      <Hydration />
      <PrimeIce />
      <Energy />
    </div>
  )
}

export default Home