import userModel from "../models/usermodel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET) // Token expiration added
}

// Route for user login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find the user by email
        const user = await userModel.findOne({ email }); // Added await here
        if (!user) {
            return res.json({ success: false, message: "User not found, please sign up" });
        }

        // Compare the provided password with the hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            const token = createToken(user._id);
            return res.json({ success: true, token });
        } else {
            return res.json({ success: false, message: "Invalid credentials" });
        }
    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: err.message || "An error occurred" });
    }
};

// Route for user registration
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Checking if user already exists
        const exist = await userModel.findOne({ email });
        if (exist) {
            return res.json({ success: false, message: "User already exists" });
        }

        // Validate email and password
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" });
        }
        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a stronger password" });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        // Create and save new user
        const newUser = new userModel({
            name,
            email,
            password: hash
        });
        const savedUser = await newUser.save(); // Await the save operation

        // Create a token for the user
        const token = createToken(savedUser._id);
        res.json({ success: true, token });

    } catch (err) {
        console.log(err);
        res.json({ success: false, message: err.message || "An error occurred" });
    }
}

// Route for admin login
const adminLogin = (req, res) => {
    try{
        const{email,password}=req.body
        if(email===process.env.ADMIN_EMAIL &&password===process.env.ADMIN_PASSWORD){
const token =jwt.sign(email+password,process.env.JWT_SECRET);
res.json({success:true,token})
        }
        else{
            res.json({success:false,message:"invalid"})
        }
    }catch(err){
       
        console.log(err);
        res.json({ success: false, message: err.message || "An error occurred" });
    }

}

export { loginUser, registerUser, adminLogin };
