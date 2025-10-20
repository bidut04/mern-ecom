import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/shopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const BestSaler = () => {
    const { products } = useContext(ShopContext);
    const [bestSaler, setBestSaler] = useState([]);

    useEffect(() => {
        const bestProducts = products.filter((item) => item.bestseller);
        setBestSaler(bestProducts.slice(0, 5));
    }, [products]); // Add products to the dependency array

    return (
        <div className='my-10'>
            <div className='text-center text-3xl py-8'>
                <Title text1={'BEST'} text2={'SELLER'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. A aspernatur illum beatae quidem architecto blanditiis quas deserunt, amet, fugit quia vitae rerum! Quas?
                </p>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                {bestSaler.map((item) => (
                    <ProductItem 
                        key={item._id} // Use item._id for better uniqueness
                        id={item._id} 
                        image={item.image} 
                        name={item.name} 
                        price={item.price} 
                    />
                ))}
            </div>
        </div>
    );
};

export default BestSaler;
