import React from 'react';
import CricketImg from "../../assets/banner-main.png";
import BackgroundImg from "../../assets/bg-shadow.png"

const Banner = () => {
    return (
        <div className='w-10/12 mx-auto mt-4  flex flex-col gap-3 rounded-2xl bg-black mb-36'
         style={{ backgroundImage: `url(${BackgroundImg})` }}>
            <div className="flex justify-center mb-6  h-11/12 mt-3">
          <img
            src={CricketImg} // replace with your image path
            alt="Cricket Logo"
        
          />
        </div>

        {/* Title */}
        <div className="flex justify-center mb-6">
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">
          Assemble Your Ultimate Dream 11 Cricket Team
        </h1>
        </div>

        {/* Subtitle */}
        <div className="flex justify-center mb-6">
            <p className="text-lg md:text-xl text-gray-300  text-white">
          Beyond Boundaries Beyond Limits
        </p>
        </div>

        {/* CTA Button */}
        <div className='flex justify-center mb-6 '>
            <div className='border-1 border-[#E7FE29] p-2 rounded-lg'>
                <button className="bg-[#E7FE29] hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-lg shadow-lg transition w">
          Claim Free Credit
        </button>
            </div>
            
        </div>
        </div>
    );
};

export default Banner;