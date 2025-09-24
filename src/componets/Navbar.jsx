import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { FaBeer } from 'react-icons/fa';
import { FaCartArrowDown } from "react-icons/fa";
import { MdBookmarkAdd } from "react-icons/md";
import { CartContext } from '../providers/Context';


const Navbar = () => {
    const {cart,} = useContext(CartContext)
    console.log(cart);
    return (
        <div className="navbar bg-base-100 shadow-sm max-w-screen-2xl mx-auto p-8 md:px-12 lg:px-16 xl:px-24">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="cursor-pointer mr-2 lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><NavLink className={({ isActive }) => isActive ? "text-indigo-400" : ""} to='/'>Home</NavLink></li>
                        <li><NavLink className={({ isActive }) => isActive ? "text-indigo-400" : ""} to='/about'>About</NavLink></li>
                        <li><NavLink className={({ isActive }) => isActive ? "text-indigo-400" : ""} to='/cart'><FaCartArrowDown size={20} /></NavLink></li>
                        <li><NavLink className={({ isActive }) => isActive ? "text-indigo-400" : ""} to='/favorites'><MdBookmarkAdd size={22} /></NavLink></li>
                    </ul>
                </div>
                <Link to='/' className="font-bold text-2xl">Flash</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                {/* <ul className="menu menu-horizontal px-1">
                    <li><a>Item 1</a></li>
                    <li>
                        <details>
                            <summary>Parent</summary>
                            <ul className="p-2">
                                <li><a>Submenu 1</a></li>
                                <li><a>Submenu 2</a></li>
                            </ul>
                        </details>
                    </li>
                    <li><a>Item 3</a></li>
                </ul> */}
            </div>
            <div className="navbar-end hidden lg:flex">
                <ul className="menu menu-horizontal px-1 ">
                    <li><NavLink className={({ isActive }) => isActive ? "text-indigo-400" : ""} to='/'>Home</NavLink></li>
                    <li><NavLink className={({ isActive }) => isActive ? "text-indigo-400" : ""} to='/about'>About</NavLink></li>

                    <li><NavLink className={({ isActive }) => isActive ? "text-indigo-400" : ""} to='/cart'><FaCartArrowDown size={20} /></NavLink></li>
                    <p>{cart.length}</p>
                    

                    <li><NavLink className={({ isActive }) => isActive ? "text-indigo-400" : ""} to='/favorites'><MdBookmarkAdd size={22} /></NavLink></li>
                    {/* <li>
                        <details>
                            <summary>Parent</summary>
                            <ul className="p-2">
                                <li><a>Submenu 1</a></li>
                                <li><a>Submenu 2</a></li>
                            </ul>
                        </details>
                    </li>
                    <li><a>Item 3</a></li> */}
                </ul>
                <a className="btn">Button</a>
            </div>
        </div>
    );
};

export default Navbar;