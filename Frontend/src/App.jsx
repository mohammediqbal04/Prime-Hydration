import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './Pages/Home'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import HydrationPage from './Pages/HydrationPage'
import CollectorPage from './Pages/ProductPages/CollectorPage';
import SournovaPage from './Pages/ProductPages/SournovaPage';
import Futurefreeze from './Pages/ProductPages/Futurefreeze';
import Icepop from './Pages/ProductPages/IcepopPage';
import Cherryfreeze from './Pages/ProductPages/Cherryfreeze';
import Ksipage from './Pages/ProductPages/KsiPage';
import KsiPage from './Pages/ProductPages/KsiPage';
import ScrollToTop from './Components/ScrollToTop';
import About from './Pages/About';

const App = () => {
  return (
    <>
      <Navbar/>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<div className="pt-[70px]"><Home/></div>} />
        <Route path="/about" element={<div className="pt-[80px]"><About/></div>} />        
        <Route path="/login" element={<div className="pt-[80px]"><Login/></div>} />
        <Route path="/signup" element={<div className="pt-[80px]"><Signup/></div>} />
        <Route path="/products/hydration" element={<div className="pt-[70px]"><HydrationPage/></div>} />
        <Route path="/products/collectorpage" element={<div className="pt-[70px]"><CollectorPage/></div>} />
        <Route path="/products/sournovapage" element={<div className="pt-[70px]"><SournovaPage/></div>} />
        <Route path='/products/futurefreeze' element={<div className='pt-[70px]'><Futurefreeze/></div>} />
        <Route path='/products/icepop' element={<div className='pt-[70px]'><Icepop/></div>} />
        <Route path='/products/cherryfreeze' element={<div className='pt-[70px]'><Cherryfreeze/></div>} />
        <Route path='/products/berryfreeze' element={<div className='pt-[70px]'><KsiPage/></div>} />        
      </Routes>
      <Footer/>
    </>
  )
}

export default App