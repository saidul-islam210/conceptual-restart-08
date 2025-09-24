import React from 'react';
import { Link } from 'react-router';
import { RiDeleteBin3Fill } from "react-icons/ri";
// import { removeFavorite } from '../pages/utilities';

const PhoneCard = ({ phone, deletable,handleDelete}) => {
    const { name, image, description, id } = phone || {};
    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
                <figure>
                    <img
                        src={image}
                        alt="image" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{name}</h2>
                    <p>{description}</p>
                    <div className="card-actions justify-end">
                        <Link to={`/phoneDetails/${id}`} className="relative inline-block px-4 py-2 font-medium group cursor-pointer">
                            <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:-translate-x-0 group-hover:-translate-y-0"></span>
                            <span className="absolute inset-0 w-full h-full bg-white border-2 border-black group-hover:bg-black"></span>
                            <span className="relative text-black group-hover:text-white">View more</span>
                        </Link>
                    </div>
                </div>

                {deletable &&(
                    <div onClick={() =>handleDelete(id)} className="bg-gray-900 p-3 ml-5 rounded-full hover:bg-gray-300 group cursor-pointer hover:scale-105 absolute -top-4 -right-4">
                        <RiDeleteBin3Fill className='text-gray-100 group-hover:text-gray-900' size={23}/>
                    </div>
                )}
                {/* <div onClick={ () =>removeFavorite(id)}>
                     {
                    deletable && <div className="absolute -top-4 -right-4   cursor-pointer">
                        <RiDeleteBin3Fill size={23} />
                    </div>
                }
                </div> */}
                {/* {
                    deletable && <div className="absolute -top-4 -right-4   cursor-pointer">
                        <RiDeleteBin3Fill size={23} />
                    </div>
                } */}
            </div>

            {/* <div>X</div> */}
        </div>
    );
};

export default PhoneCard;