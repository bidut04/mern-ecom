import React, { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios';
import { backendUrl } from '../App';

const Add = ({ token }) => {
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topware");
  const [price, setPrice] = useState("");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const onSubmithandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("subCategory", subCategory); // Ensure subcategory is included
      formData.append("price", price);
      formData.append("bestseller", bestseller); // Send boolean correctly
      formData.append("sizes", JSON.stringify(sizes)); // Send sizes as JSON string

      if (image1) formData.append("image1", image1);
      if (image2) formData.append("image2", image2);
      if (image3) formData.append("image3", image3);
      if (image4) formData.append("image4", image4);

      const response = await axios.post(backendUrl + '/api/product/add', formData, {
        headers: {
          token
        }
      });

      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <form className='flex flex-col items-start gap-3' onSubmit={onSubmithandler}>
      <div>
        <p className='mb-2'>Upload image</p>
        <div className='flex gap-2'>
          {[image1, image2, image3, image4].map((image, index) => (
            <label key={index} htmlFor={`image${index + 1}`}>
              <img
                width="80"
                src={image ? URL.createObjectURL(image) : assets.upload_area}
                alt={`Image ${index + 1}`}
              />
              <input
                onChange={(e) => {
                  const setImage = [setImage1, setImage2, setImage3, setImage4][index];
                  setImage(e.target.files[0]);
                }}
                type="file"
                id={`image${index + 1}`}
                hidden
              />
            </label>
          ))}
        </div>
      </div>

      <div className='w-full'>
        <p className='mb-2'>Product name</p>
        <input
          className='w-full max-w-[500px] px-3 py-2'
          type="text"
          placeholder='type here'
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className='w-full'>
        <p className='mb-2'>Product description</p>
        <textarea
          className='w-full max-w-[500px] px-3 py-2'
          placeholder='type content'
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8 items-center'>
        <div>
          <p>Product category</p>
          <select
            className='px-2 py-2 w-full'
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Child">Child</option>
          </select>
        </div>

        <div>
          <p>Product Subcategory</p>
          <select
            className='px-2 py-2 w-full'
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)} // Ensure subcategory is set correctly
          >
            <option value="Topware">Topware</option>
            <option value="Bottomware">Bottomware</option>
            <option value="Winterware">Winterware</option>
          </select>
        </div>

        <div>
          <p>Product price</p>
          <input
            type="number"
            placeholder="25"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="px-2 py-2 w-full"
          />
        </div>
      </div>

      <div>
        <p className='mb-2'>Product Size</p>
        <div className='flex gap-2'>
          {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
            <div key={size}>
              <p
                className={`bg-slate-200 px-3 py-1 cursor-pointer ${sizes.includes(size) ? 'bg-blue-400' : ''}`}
                onClick={() => {
                  if (sizes.includes(size)) {
                    setSizes(sizes.filter((s) => s !== size));
                  } else {
                    setSizes([...sizes, size]);
                  }
                }}
              >
                {size}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className='flex gap-2 mt-2'>
        <input
          type="checkbox"
          id="bestseller"
          checked={bestseller}
          onChange={() => setBestseller(!bestseller)}
        />
        <label className='cursor-pointer' htmlFor="bestseller">
          Add to bestseller
        </label>
      </div>

      <button
        className='bg-black rounded-sm text-white py-3 mt-4 w-28'
        type='submit'
      >
        Add
      </button>
    </form>
  );
}

export default Add;
