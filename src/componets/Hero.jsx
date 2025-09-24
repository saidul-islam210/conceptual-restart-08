import React, { useState } from 'react';
import banner from '../assets/banner.png'
import Button from '../pages/Button';
const Hero = ({handleSearch}) => {
    const [searchText,setSearchText] = useState("")
    // console.log(searchText);
    return (
        <div className='py-12'>

            <img src={banner} className='w-full mx-auto md:max-w-md' alt="img" />
            <div className='text-center space-y-4'>
                <h1 className='font-thin text-2xl lg:text-5xl mb-4'>Browse , Search, View and Buy</h1>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut <br /> obcaecati sunt dolor necessitatibus mollitia odit.</p>
            </div>
            <form onSubmit={(e) => {
                handleSearch(e,searchText)
                setSearchText('')
            }} className='flex flex-col md:flex-row justify-center items-center mb-4 md:px-24'>

                <input
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                type="text" 
                placeholder='Search Phon by Name ....' className='text-sky-500 text-xl border-gray-400 rounded shadow-md w-2/3 h-12 p-6 mb-3 focus:outline-none focus:shadow-outline md:mr-2 md:mb-0' />

                <Button type='submit' label ='Search'></Button>

                {/* <button>Search</button> */}

                {/* <button type='submit' href="#_" className="relative inline-block text-lg group cursor-pointer">
                    <span className="relative z-10 block px-5 py-3 overflow-hidden font-medium leading-tight text-gray-800 transition-colors duration-300 ease-out border-2 border-gray-900 rounded-lg group-hover:text-white">
                        <span className="absolute inset-0 w-full h-full px-5 py-3 rounded-lg bg-gray-50"></span>
                        <span className="absolute left-0 w-48 h-48 -ml-2 transition-all duration-300 origin-top-right -rotate-90 -translate-x-full translate-y-12 bg-gray-900 group-hover:-rotate-180 ease"></span>
                        <span className="relative">Search</span>
                    </span>
                    <span className="absolute bottom-0 right-0 w-full h-12 -mb-1 -mr-1 transition-all duration-200 ease-linear bg-gray-900 rounded-lg group-hover:mb-0 group-hover:mr-0" data-rounded="rounded-lg"></span>
                </button> */}
            </form>
        </div>
    );
};

export default Hero;