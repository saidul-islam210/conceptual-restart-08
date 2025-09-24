import React from 'react';
import { Link } from 'react-router';
import Button from './Button';

const EmptyState = () => {
    return (
        <div>
            <div className='text-center justify-center space-y-4'>
                <h1 className='font-thin text-2xl lg:text-5xl mb-4'>No Found Data ! Please Go to home</h1>
                {/* <p>please Go to home</p> */}
                <Link to='/'>
                <button type="button" class="text-gray-900 bg-gradient-to-r text-2xl from-red-200 via-red-300 to-yellow-200 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400 font-medium rounded-lg cursor-pointer px-5 py-2.5 text-center me-2 mb-2 lg:text-xl">Go to Home</button>
                </Link>
            </div>
        </div>
    );
};

export default EmptyState;