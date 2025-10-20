import express from 'express'

import {addProduct, removeProduct,productList,singleProductInfo} from '../controlers/productcontroler.js'
import uploade from '../midelware/multer.js';
import adminAuth from '../midelware/adminAuth.js';
const productRouts=express.Router();
productRouts.post('/add',adminAuth,uploade.fields([{name:"image1",maxCount:1},{name:"image2",maxCount:1},{name:"image3",maxCount:1},{name:"image4",maxCount:1}]),addProduct);
productRouts.post('/remove',adminAuth,removeProduct);
productRouts.post('/product_list',productList);
productRouts.get('/single_product_info',singleProductInfo);
export default productRouts;
