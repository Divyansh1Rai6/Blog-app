import React, { useState } from 'react'

import { Link } from 'react-router-dom'
import { Menu, ArrowRight, ArrowLeft } from 'lucide-react'
const Navbar = () => {
  const [showMenu, setshowMenu] = useState(false)
  return (
    <div>
      <header className='bg-cyan-900 flex flex-row items-center justify-between sm:justify-around p-4 z-10 fixed top-0 left-0 w-full'>
        <h1 className='text-cyan-100 font-bold text-2xl'>Blogg App</h1>

        <nav className='hidden sm:flex items-center justify-between gap-4'>
          <ul className='flex gap-4 text-cyan-100 font-bold text-xl'>
            <li><Link to='/' className='hover:bg-gray-400 p-2 rounded-lg'>Home</Link></li>
            <li><Link to='/write' className='hover:bg-gray-400 p-2 rounded-lg'>Write</Link></li>
            <li><Link to='/login' className='hover:bg-gray-400 p-2 rounded-lg'>Login</Link></li>
          </ul>
        </nav>
        
          <nav>

            <button onClick={() => setshowMenu(!showMenu)} className='sm:hidden text-cyan-100 font-bold text-xl'>{showMenu ? <ArrowRight /> : <Menu />}</button>

            {showMenu && (
              <>
                <ul className='text-cyan-100 font-bold text-xl'>
                  <li><Link to='/'>Home</Link></li>
                  <li><Link to='/write'>Write</Link></li>
                  <li><Link to='/login'>Login</Link></li>
                </ul>
              </>
            )}
          </nav>
      </header>
    </div>
  )
}

export default Navbar