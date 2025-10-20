
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectCloudinary from './config/coludinary.js'; // Corrected spelling of 'cloudinary'
import productModel from './models/mongodb.js'; // Adjust the path as needed
import userModel from './models/usermodel.js';
import connectDB from './config/mongoose-connection.js';
import userRouter from './routes/userRoute.js';
import productRoutes from './routes/productsRoute.js'; // Corrected spelling of 'productRoutes'

connectDB();

const app = express();
const port = process.env.PORT || 3000;

connectCloudinary();
app.use(express.json());
app.use(cors());
app.use('/api/user', userRouter); // Only one instance of userRouter is needed
app.use('/api/product', productRoutes); // Corrected to use 'productRoutes'

app.get('/', (req, res) => {
    res.send("hey");
});

app.listen(port, () => {
    console.log(`Server is running on PORT number: ${port}`);
});
