import React from 'react';
import NavImg from "../../assets/logo.png"
import CoinImg from "../../assets/dollar-1.png"

const Navbar = ({amount}) => {
    return (
        <div className='w-10/12 mx-auto'>
            <div className="navbar bg-base-100 ">
 
  <div className="flex-1">
    <img src={NavImg} alt="" />
  </div>
  <div className="flex justify-between gap-6">
    <p>Home</p>
    <p>Fixture</p>
    <p>Teams</p>
    <p>Schedules</p>
    <div className='flex gap-1 font-bold'>
        <span>{amount}</span>
        <span>Coin</span>
        <img src={CoinImg} alt="" />
    </div>
    
  </div>
</div>
            
        </div>
    );
};

export default Navbar;