import React, { useContext } from 'react';
import { useLoaderData, useParams } from 'react-router';
import Button from './Button';
import { MdBookmarkAdd } from "react-icons/md";
import { FaCartArrowDown } from "react-icons/fa";
import { addFavorite, addToCart, getCart } from './utilities';
import { CartContext } from '../providers/Context';


const PhoneDetails = () => {
    const {setCart} = useContext(CartContext)
    const data = useLoaderData()
    // const prams = useParams()
    const {id} = useParams()
    const singlePhone = data.find(phone => phone.id === parseInt(id))
    const { name, image,description,brand} = singlePhone || {};
    const handleFavorite = () =>{
        addFavorite(singlePhone)
    }
    const handleCart = () =>{
        addToCart(singlePhone)
        setCart(getCart())
    }

    // console.log(id);
    // console.log(singlePhone);
    // console.log(prams);
    // console.log(data);
    return (
        <div className='w-full py-12'>
            <img src={image} alt="image" className='w-full mx-auto md:w-auto md:8'/>
            <div className='flex justify-between mt-4'>
                <div>
                    <h1 className='text-6xl mb-8 '>{name}</h1>
                    <h1 className='text-4xl'>Details</h1>
                    <h2 className='text-xl'>{brand}</h2>
                    <p className='text-xl'>{description}</p>
                    {/* <h2 className='text-xl'>{price}</h2> */}

                    
                </div>
                <div className='flex gap-4'>
                    <Button onClick={handleCart} label = {<FaCartArrowDown size={23}/>}></Button>

                    <Button onClick={handleFavorite} label = {<MdBookmarkAdd size={23} />}></Button>
                </div>
            </div>
        </div>
    );
};

export default PhoneDetails;