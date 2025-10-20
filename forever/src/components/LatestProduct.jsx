
import React, { useEffect, useState } from 'react';
import { useShop } from '../context/shopContext'; // Correctly import the useShop hook
import Title from './Title';
import ProductItem from './ProductItem';

const LatestProduct = () => {
  const { products } = useShop(); // Use the context to get products
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    // Set the latest products to the first 10 from the products array
    setLatestProducts(products.slice(0, 10));
  }, [products]); // Dependency array includes `products` to update when products change

  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'LATEST'} text2={'COLLECTION'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the 
        </p>
      </div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {latestProducts.map((image) => (
          <ProductItem 
            key={image._id} 
            id={image._id} 
            image={image.image} 
            name={image.name} 
            price={image.price} 
           
          />
        ))}
      </div>
    </div>
  );
};

export default LatestProduct;
