import axios from 'axios'
import React, { useState } from 'react';
import { backendUrl } from '../App';
import { toast } from 'react-toastify';

const Login = ({setToken}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmitHandler = async (e) => {
       try {
        e.preventDefault();
        // Add your submit logic here (e.g., authentication)
       const response = await axios.post(backendUrl+'/api/user/admin',{email,password})
       console.log(response);
       
     if(response.data.success){
      setToken(response.data.token)
     }else{
      toast.error(response.data.messege)
     }

       } catch (error) {
        console.log(error);
        toast.error(error.messege)
        
       }
       
    };

    return (
        <div className='min-h-screen flex items-center justify-center w-full'>
            <div className='bg-white shadow-md rounded-lg px-8 py-6 max-w-md'>
                <h1 className='text-2xl font-bold mb-4'>Admin Panel</h1>

                {/* Fixed the typo: "from" -> "form" */}
                <form onSubmit={onSubmitHandler}>
                    <div className='mb-3 min-w-72'>
                        <p className='text-sm font-medium text-gray-700 mb-2'>Email Address</p>
                        {/* Fixed onChange handlers */}
                        <input
                            className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none'
                            type='email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='your@email.com'
                            required
                        />
                    </div>
                    <div>
                        <p className='text-sm font-medium text-gray-700 mb-2'>Password</p>
                        {/* Fixed onChange handlers */}
                        <input
                            className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none'
                            type='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder='Enter your password'
                            required
                        />
                    </div>
                    <button type='submit' className='mt-2 w-full py-2 px-4 rounded-md text-white bg-black'>
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
