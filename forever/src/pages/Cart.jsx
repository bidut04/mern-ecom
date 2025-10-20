import React, { useContext, useState, useEffect } from 'react';
import { ShopContext } from '../context/shopContext';
import Title from '../components/Title';
const Cart = () => {
    const { products, cartitems } = useContext(ShopContext);
    const [createData, setCreateData] = useState([]);

    useEffect(() => {
        const tempData = [];
        for (const items in cartitems) {
            for (const item in cartitems[items]) {
                if (cartitems[items][item] > 0) {
                    tempData.push({
                        _id: items,
                        size: item,
                        quantity: cartitems[items][item]
                    });
                }
            }
        }
        setCreateData(tempData);
        console.log(tempData); // Log tempData for debugging
    }, [cartitems]);

    return (
        <div className='border-t pt-14'>
            <div className='text-2xl mb-3'>
                <Title text1={'your'} text2={'cart'} />
            </div>
            <div>
                {createData.map((item, index) => {
                    const productData = products.find(product => product._id === item._id);
                    return (
                        <div key={index} className='py-4 border-t border-b text-gray-700 grid grid-cols--[4fr_2fr_0.5fr] items-center gap-4'>
                            {productData ? (
                                <div className='flex items-start gap-6'>
                                  <img src={productData.image[0]} alt=""  className='w-10'/>
                                    <h3>{productData.name}</h3> {/* Assuming product has a name property */}
                                    <p>Quantity: {item.quantity}</p> {/* Updated to match the property name */}
                                </div>
                            ) : (
                                <p>Product not found</p>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Cart;
