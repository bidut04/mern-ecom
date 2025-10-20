// import React, { useState } from 'react'
// import { assets } from '../assets/assets'
// import { NavLink,Link } from 'react-router-dom'

// const Navbar = () => { 
//      const [visible,setVisible] = useState(false)

//     return (
      
//         <div className='flex item-center justify-center justify-between py-5 font-medium'>
//             <img src={assets.logo} className='w-24' alt="" />
//             <ul className='hidden sm:flex gap-5 text-5m text-gray-700'>
//                 <NavLink to='/' className="flex flex-col items-center gap-1 ">
//                     <p>Home</p>
//                     <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
//                 </NavLink>

//                 <NavLink to='/collection' className="flex flex-col items-center gap-1 ">
//                     <p>Collection</p>
//                     <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
//                 </NavLink>

//                 <NavLink to='/about' className="flex flex-col items-center gap-1 ">
//                     <p>About</p>
//                     <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
//                 </NavLink>

//                 <NavLink to='/contect' className="flex flex-col items-center gap-1 ">
//                     <p>Contact</p>
//                     <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
//                 </NavLink>
//             </ul>
//             <div className='flex item-center gap-6'>
//                 <img src={assets.search_icon} className='w-5 h-5 cursor-pointer text-black' alt="" />
//                 <div className=' group relative'>
//                     <img src={assets.profile_icon} className='w-5 h-6 cursor-pointer' alt="" />
//                     <div className=' group-hover:block hidden absolute dropdown-manu right-0 pt-4'>
//                         <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-grey-500 rounded'>
//                             <p className='cursor-pointer hover:text-black'>My profile</p>
//                             <p className='cursor-pointer hover:text-black'>Ordre</p>
//                             <p className='cursor-pointer hover:text-black'>Logout</p>

//                         </div>
//                     </div>
                  
//                 </div>
//                 <Link to="/cart" className='relative'>
//                 <img src={assets.cart_icon} className='w-5 min-w-5' />
//                 <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-squire rounded-full text-[8px]'>1</p>
//                     </Link>
//                     <img onClick={()=>setVisible(true)} src={assets.menu_icon} className='w-3 cursor-pointer sm:hidden'/>
//                 </div>
//                 {/* sidebarmanu fro small scrine */}
//                 <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-full'}`}>
//      <div className='flex flex-col center text-gray-600'>
//      <div 
       
//       className='flex items-center gap-4 p-3 cursor-pointer' // Fixed 'item-center' to 'items-center'
//     >
//       <img 
//         src={assets.dropdown_icon} 
//         className='h-4 w-4 rotate-180' 
//         alt="Back" onClick={() => setVisible(false)} // Descriptive alt text
//       />
//       <p>Back</p>
//     </div>

//      </div>
//     </div>
//             </div>
//             )
// }

//             export default Navbar
import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { NavLink, Link } from 'react-router-dom';
import { ShopContext } from '../context/shopContext';

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const {setShowSearch,getCartCount} =useContext(ShopContext)

  return (
    <div className='flex items-center justify-between py-5 font-medium'>
      <img  src={assets.logo} className='w-24' alt="Logo" />

      {/* Desktop Navigation */}
      <ul className='hidden sm:flex gap-5 text-lg text-gray-700'>
        <NavLink to='/' className="flex flex-col items-center gap-1">
          <p>Home</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>

        <NavLink to='/collection' className="flex flex-col items-center gap-1">
          <p>Collection</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>

        <NavLink to='/about' className="flex flex-col items-center gap-1">
          <p>About</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>

        <NavLink to='/contact' className="flex flex-col items-center gap-1">
          <p>Contact</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
      </ul>

      <div className='flex items-center gap-6'>
        <img onClick={()=>setShowSearch(true)}  src={assets.search_icon} className='w-5 h-5 cursor-pointer' alt="Search" />
        
        <div className='group relative'>
          <img src={assets.profile_icon} className='w-5 h-6 cursor-pointer' alt="Profile" />
          <div className='group-hover:block hidden absolute right-0 pt-4'>
            <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
              <p className='cursor-pointer hover:text-black'>My profile</p>
              <p className='cursor-pointer hover:text-black'>Order</p>
              <p className='cursor-pointer hover:text-black'>Logout</p>
            </div>
          </div>
        </div>
        
        <Link to="/cart" className='relative'>
          <img src={assets.cart_icon} className='w-5' alt="Cart" />
          <p className='absolute right-[-5px] bottom-[5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-xs'>
            {getCartCount()}
          </p>
        </Link>

        <img onClick={() => setVisible(true)} src={assets.menu_icon} className='w-6 cursor-pointer sm:hidden' alt="Menu" />
      </div>

      {/* Sidebar Menu for Small Screens */}
      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-90' : 'w-0'}`}>
        <div className='flex flex-col items-center text-gray-600'>
          <div 
            className='flex items-center gap-4 p-3 cursor-pointer'
            onClick={() => setVisible(false)}
          >
            <img 
              src={assets.dropdown_icon} 
              className='h-4 w-4 rotate-180' 
              alt="Back"
            />
            <p>Back</p>
          </div>
          <NavLink to='/'>Home</NavLink>
          <NavLink to='/collection'>Collection</NavLink>
          <NavLink to='/about'>About</NavLink>
          <NavLink to='/contact'>Contact</NavLink>
          
        </div>
      </div>
    </div>
  );
};

export default Navbar;
