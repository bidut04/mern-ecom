import React from 'react';
import { assets } from '../assets/assets';
import { NavLink } from 'react-router-dom';

const NewsLetterBox = () => {
    return (
        <div className="my-10 mt-40 text-sm">
            <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14">
                <div>
                    <img src={assets.logo} alt="Logo" className="mb-5 w-32" />
                    <p className="w-full md:w-2/3 text-gray-600">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint dolores molestiae accusamus voluptatem velit ipsa quo cupiditate in repudiandae, ullam voluptas provident.
                    </p>
                </div>
                <div>
                    <p className="text-xl font-medium mb-5">COMPANY</p>
                    <ul className="flex flex-col gap-1 text-gray-600">
                        <li>
                            <NavLink to='/' className={({ isActive }) => (isActive ? 'text-blue-500' : '')}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to='/collection' className={({ isActive }) => (isActive ? 'text-blue-500' : '')}>
                                Collection
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to='/about' className={({ isActive }) => (isActive ? 'text-blue-500' : '')}>
                                About
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to='/contact' className={({ isActive }) => (isActive ? 'text-blue-500' : '')}>
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default NewsLetterBox;
