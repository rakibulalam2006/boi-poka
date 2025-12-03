import React from 'react';
import BannerImg from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className='bg-gray-300 flex flex-col lg:flex-row  justify-between items-center my-7 p-5 lg:p-16  rounded-lg'>
            <div>
                <h1 className='text-black text-4xl font-bold'>Books to freshen up <br /> your bookshelf</h1>
                <button className='btn bg-[#23BE0A] font-bold my-5'>View The List</button>
            </div>
            <div>
                <img className='max-w-80 rounded-md' src={BannerImg} alt="" />
            </div>
        </div>
    );
};

export default Banner;