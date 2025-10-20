import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/shopContext';
import { assets } from '../assets/assets';
import Relatedproduct from '../components/Relatedproduct';

const Product = () => {
  const { productId } = useParams();
  const { products, currency,addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  const fetchProductData = () => {
    const foundProduct = products.find(item => item._id === productId);
    setProductData(foundProduct || null);
    if (foundProduct) {
      const productImage = foundProduct.image[0];
      setImage(productImage);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  const handleThumbnailClick = (thumbnail) => {
    setImage(thumbnail);
  };

  return (
    <div className="container mx-auto p-4">
      {productData ? (
        <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
              <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
                {productData.image.map((item, index) => (
                  <img
                    src={item}
                    key={index}
                    className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
                    alt={`Thumbnail ${index + 1}`}
                    onClick={() => handleThumbnailClick(item)}
                  />
                ))}
              </div>
              <div className='w-full sm:w-[80%]'>
                <img className='w-full h-250' src={image} alt={productData.name} />
              </div>
            </div>
            <div className='flex-1'>
              <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
              <div className='flex item-center gap-1 mt-2'>
                <img className='w-3 h-3' src={assets.star_icon} alt="" />
                <img className='w-3 h-3' src={assets.star_icon} alt="" />
                <img className='w-3 h-3' src={assets.star_icon} alt="" />
                <img className='w-3 h-3' src={assets.star_icon} alt="" />
                <img className='w-3 h-3' src={assets.star_dull_icon} alt="" />
                <p className='p-2'>(122)</p>
              </div>
              <p className='mt-5 text-2xl font-medium'>{currency}{productData.price}</p>
              <p className='mt-5 text-gray-500 md:w-4/5 '>{productData.description}</p>
              <div className='flex flex-col gap-4 my-8'>
                <p>Select Size</p>
                <div className='flex gap-2'>
                  {productData.sizes.map((item, index) => (
                    <button onClick={() => setSize(item)} className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`} key={index}>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={()=>addToCart(productData._id,size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'>Add to Cart</button>
              <hr className='mt-8 sm:w-4/5' />
              <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
                <p>100% Original product.</p>
                <p>Cash on delivery is available for this product.</p>
                <p>Easy return and exchange policy within 7 days.</p>
              </div>
            </div>
          </div>

          <div className='mt-20'>
<div className='flex'>
  <b className='border px-5 py-3 text-sm'>description</b>
  <p className='border px-5 py-3 text-sm'>reviews(122)</p>
</div>
<div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
  <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eveniet possimus maxime eius aliquam quasi quidem quo mollitia facere veritatis nobis! Accusamus, tempore nesciunt?</p>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Et officia iure harum praesentium voluptatibus vero libero corrupti illo obcaecati at?</p>
</div>
          </div>

          <Relatedproduct category={productData.category} subCategory={productData.subCategory} />
        </div>
      ) : (
        <p>Product not found</p>
      )}
    </div>
  );
}

export default Product;
