import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/shopContext';
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';

const Search = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes('collection')) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  return showSearch && visible ? (
    <div className='border-t border-b bg-gray-50 text-center h-[3vw]'>
      <div className='inline-flex items-center justify-center border-gray-400 px-5 py-2 my-2 mx-2 w-1/4 sm:w-1/2 h-10'>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='flex-1 bg-inherit text-base py-1 rounded-full'
          type="text"
          placeholder='Search...'
        />
        <img src={assets.search_icon} className='w-4' alt="Search Icon" />
        <img
          src={assets.cross_icon}
          className='w-4 inline cursor-pointer'
          onClick={() => setShowSearch(false)}
          alt="Close Search Icon"
        />
      </div>
    </div>
  ) : null;
};

export default Search;
