import React, { createContext, useContext, useEffect, useState } from "react";
import { products } from "../assets/"; // Ensure the path is correct
import { toast } from "react-toastify";

// Create the context with default values
export const ShopContext = createContext({
  currency: '$',
  DeliveryFee: 10,
  products: [],
  showSearch: false,
  setShowSearch: () => {},
  search: '',
  setSearch: () => {},
  cartitems:{},
  setCartitems:()=>{},
  addToCart:()=>{},
  getCartCount:()=>{}
});

// Custom hook to use the context
export const useShop = () => {
  return useContext(ShopContext);
};

// Create the provider component
export const ShopProvider = ({ children }) => {
  const currency = '$';
  const DeliveryFee = 10;
  const [showSearch, setShowSearch] = useState(false); // Initial value should be a boolean
  const [search, setSearch] = useState('');
  const [cartitems,setCartitems]=useState({})
// const[cartItem,setCartItem]=useState({});

const addToCart = async(itemId,size)=>{
  if(!size){
    toast.error('select product type');
    return;
  }
let cartData=structuredClone(cartitems);
console.log(cartData);

if(cartData[itemId]){
  if(cartData[itemId][size]){
    cartData[itemId][size]+=1;

  }else{
    cartData[itemId][size]=1;
  }
}else{
  cartData[itemId]={};
  cartData[itemId][size]=1;
}
setCartitems(cartData);
}
const getCartCount =()=>{

  
  let total_count=0;
  for(const items in cartitems){
    console.log(items);
    for(const item in cartitems[items]){
      console.log(item);
      
      try{
if(cartitems[items][item]>0){
  total_count+=cartitems[items][item]
}
      }catch(error){
console.log(error);

      }
    }
  }
  return total_count;
}
  return (
    <ShopContext.Provider
      value={{
        currency,
        DeliveryFee,
        products,
        showSearch,
        setShowSearch,
        search,
        setSearch,
        cartitems,
        setCartitems,
        addToCart,
        getCartCount
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};


// Import necessary libraries and hooks
// import React, { useState, createContext } from 'react';
// import { toast } from 'react-toastify';

// // Create a context for the shop
// export const ShopContext = createContext();

// // Create the provider component
// export const ShopProvider = ({ children }) => {
//   // Define a constant for currency
//   const currency = '$';
  
//   // Define a constant for delivery fee
//   const DeliveryFee = 10;
  
//   // State to control the visibility of the search bar
//   const [showSearch, setShowSearch] = useState(false); // Initial value should be a boolean
  
//   // State to store the search query
//   const [search, setSearch] = useState('');
  
//   // State to store the items in the cart
//   const [cartitems, setCartitems] = useState({});
  
//   // Function to add an item to the cart
//   const addToCart = async (itemId, size) => {
//     // Check if size is selected
//     if (!size) {
//       toast.error('select product type'); // Show error message if size is not selected
//       return; // Exit the function
//     }
    
//     // Clone the current cart items to avoid direct state mutation
//     let cartData = structuredClone(cartitems);
//     console.log(cartData); // Log the cloned cart data for debugging
    
//     // Check if the item already exists in the cart
//     if (cartData[itemId]) {
//       // Check if the item with the specific size already exists
//       if (cartData[itemId][size]) {
//         cartData[itemId][size] += 1; // Increment the quantity if it exists
//       } else {
//         cartData[itemId][size] = 1; // Set the quantity to 1 if it doesn't exist
//       }
//     } else {
//       cartData[itemId] = {}; // Create a new entry for the item
//       cartData[itemId][size] = 1; // Set the quantity to 1
//     }
    
//     // Update the cart items state with the new cart data
//     setCartitems(cartData);
//   }
  
//   // Function to get the total count of items in the cart
//   const getCartCount = () => {
//     // Function implementation goes here
//   }
  
//   // Return the provider component with the context value
//   return (
//     <ShopContext.Provider value={{ currency, DeliveryFee, showSearch, setShowSearch, search, setSearch, cartitems, addToCart, getCartCount }}>
//       {children}
//     </ShopContext.Provider>
//   );
// }