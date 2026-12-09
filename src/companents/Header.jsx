// import React from 'react'
// import { NavLink } from 'react-router-dom'
// import rasm1 from '../assets/rasm.jpg'

// const Header = () => {
//   const linkClass = ({ isActive }) =>
//     `pb-1 border-b-2 transition-colors duration-300 ${
//       isActive
//         ? 'text-amber-300 border-amber-300 font-semibold'
//         : 'text-white border-transparent hover:text-amber-300'
//     }`

//   return (
//     <header className='w-full border-solid bg-pink-900 h-20 flex items-center'>
//       <div className='w-full flex items-center justify-between px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40'>
//         <div className='w-12 sm:w-14 md:w-16 shrink-0'>
//           <img className='rounded-full w-full' src={rasm1} alt="" />
//         </div>
//         <nav className='flex gap-2 sm:gap-4 md:gap-6 lg:gap-10 justify-center text-xs sm:text-sm md:text-lg lg:text-xl xl:text-2xl'>
//           <NavLink to="/" className={linkClass}>Asosiy Sahifa</NavLink>
//           <NavLink to="/Desserts" className={linkClass}>Art Desert</NavLink>
//           <NavLink to="/Cakes" className={linkClass}>Tortlar</NavLink>
//           <NavLink to="/About" className={linkClass}>Naborlar</NavLink>
//            <NavLink to="/contact" className={linkClass}>Bog'lanish</NavLink>
//         </nav>
//       </div>
//     </header>
//   )
// }

// export default Header


import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import rasm1 from '../assets/rasm.jpg'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `pb-1 border-b-2 transition-colors duration-300 ${
      isActive
        ? 'text-amber-300 border-amber-300 font-semibold'
        : 'text-white border-transparent hover:text-amber-300'
    }`

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="w-full bg-pink-900 min-h-20 flex items-center relative z-50">
      <div className="w-full flex items-center justify-between px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40">

        {/* Logo */}
        <div className="w-12 sm:w-14 md:w-16 shrink-0">
          <img
            className="rounded-full w-full"
            src={rasm1}
            alt="Logo"
          />
        </div>

        {/* Desktop menu */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8 text-sm lg:text-lg xl:text-xl">
          <NavLink to="/" className={linkClass}>
            Asosiy Sahifa
          </NavLink>

          <NavLink to="/Desserts" className={linkClass}>
            Art Desert
          </NavLink>

          <NavLink to="/Cakes" className={linkClass}>
            Tortlar
          </NavLink>

          <NavLink to="/About" className={linkClass}>
            Naborlar
          </NavLink>

          <NavLink to="/contact" className={linkClass}>
            Bog'lanish
          </NavLink>
        </nav>

        {/* Hamburger button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-3xl focus:outline-none"
          aria-label="Menyuni ochish yoki yopish"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-pink-950
        transition-all duration-300 overflow-hidden
        ${menuOpen ? 'max-h-96 opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
      >
        <nav className="flex flex-col items-center gap-5 py-6 text-lg">

          <NavLink onClick={closeMenu} to="/" className={linkClass}>
            Asosiy Sahifa
          </NavLink>

          <NavLink onClick={closeMenu} to="/Desserts" className={linkClass}>
            Art Desert
          </NavLink>

          <NavLink onClick={closeMenu} to="/Cakes" className={linkClass}>
            Tortlar
          </NavLink>

          <NavLink onClick={closeMenu} to="/About" className={linkClass}>
            Naborlar
          </NavLink>

          <NavLink onClick={closeMenu} to="/contact" className={linkClass}>
            Bog'lanish
          </NavLink>

        </nav>
      </div>
    </header>
  )
}

export default Header

