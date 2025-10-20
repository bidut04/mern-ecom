// import React, { useContext } from 'react'
// import { ShopContext } from '../context/shopContext'
// import { Link } from 'react-router-dom'

// const ProductItem = ({id,image,price,name}) => {
//     const {currecy}=useContext(ShopContext)
//   return (
//     <Link className=' text-gray cursor-pointer' to={`/product/${id}`}>
//       <div className='overflow-hidden'>
// <img className='hover:scale-110 transition ese-in-out' src={image[0]} alt="" />
//       </div>
//       <p className='pt-3 text-sm'>{name}</p>
//       <p className='text-sm font-medium'>{currecy}{price}</p>
//     </Link>
//   )
// }

// export default ProductItem
import React, { useContext } from 'react';
import { ShopContext } from '../context/shopContext'; // Ensure this path is correct
import { Link } from 'react-router-dom';


const ProductItem = ({ id, image, price, name}) => {
  const { currency } = useContext(ShopContext); // Fixed typo and used correct context property

  return (
    <Link className='text-gray-800 cursor-pointer' to={`/product/${id}`}>
      <div className='overflow-hidden'>
        <img 
          className='hover:scale-110 transition-transform ease-in-out' 
          src={image[0]} 
          alt={name} 
        />
      </div>
      <p className='pt-3 text-sm'>{name}</p>
      <p className='text-sm font-medium'>{currency}{price}</p>
      
    </Link>
  );
};

export default ProductItem;
