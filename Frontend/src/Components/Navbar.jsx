import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { HiMenu, HiUserCircle, HiSearch, HiX } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = React.useState(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  }

  return (
    <div className="flex justify-between items-center h-[70px] fixed top-0 left-0 w-full z-50 bg-white shadow-md px-4">
      
        {/*SIDE BAR*/}

      <div className={`fixed top-0 left-0 w-64 h-full bg-white shadow-md  z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}> 
          <div className='flex justify-between items-center p-4'>
            <button className='text-lg cursor-pointer' onClick={toggleMenu}>
              <HiX/>
            </button>
          </div>

          <nav className='flex flex-col gap-9 text-sm font-semibold p-4'>
            <NavLink to="/" onClick={toggleMenu} className='border-b border-gray-400 px-2 py-2 text-xs' style= {{ fontFamily: "Michroma, sans-serif" }}>SHOP</NavLink>
            <NavLink to="/about" onClick={toggleMenu} className='border-b border-gray-400 px-2 py-2 text-xs' style= {{ fontFamily: "Michroma, sans-serif" }}>ABOUT PRIME</NavLink>
            <NavLink to="/" onClick={toggleMenu} className='border-b border-gray-400 px-2 py-2 text-xs' style= {{ fontFamily: "Michroma, sans-serif" }}>WHERE TO BUY</NavLink>
            <NavLink to="/" onClick={toggleMenu} className='border-b border-gray-400 px-2 py-2 text-xs' style= {{ fontFamily: "Michroma, sans-serif" }}>VERIFY YOUR PRIME</NavLink>
            <div>
              <NavLink to="/login" className='font-medium border p-2 px-7 bg-black text-white'>LOGIN</NavLink> 
            </div>
          </nav>
        </div>

        <button onClick={toggleMenu} className='md:hidden flex items-center text-2xl max-sm:ml-2 cursor-pointer'>
          <HiMenu/>
        </button>

        <NavLink className='hidden md:flex md:gap-4 md:ml-20 text-[13px] font-bold'>
          <p>SHOP</p>
          <Link to="/about"> <p>ABOUT PRIME</p></Link>
          <p>WHERE TO BUY</p>
          <p>VERIFY YOUR PRIME</p>
        </NavLink>

        <img src={assets.logo} className='h-10 md:mr-50 cursor-pointer' onClick={()=> navigate("/")}></img>

        <div className='flex gap-4 items-center text-[13px] font-bold md:mr-9'>
          <div className='flex gap-2 items-center max-sm:hidden'>
            <p>SHOP TO</p>
            <button className='border px-[12px] py-[5px] min-w-[36px] max-sm:hidden'>
              IN
            </button>
            <button className='hover:border px-[12px] py-[5px] min-w-[36px] max-sm:hidden'>
              US
            </button>
          </div>

          <div className='flex gap-2 items-center'>
            <HiUserCircle className='text-2xl cursor-pointer max-sm:hidden' onClick={() => navigate("/login")} />
            <HiSearch className='text-2xl cursor-pointer ' />
          </div>
        </div>
    </div>
  )
}

export default Navbar