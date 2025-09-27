import React, { use } from 'react';
import Player from '../Player/Player';




const AvailablePlayers = ({playersPromise,setAmount,amount,setPurchasePlayer,purchasePlayer}) => {
    const availablePlayer=use(playersPromise)

    
    return (
        <div className='w-10/12 mx-auto grid grid-cols-3 gap-4'>
            {
                availablePlayer.map(player=><Player player={player} setAmount={setAmount} amount={amount}  setPurchasePlayer={setPurchasePlayer} purchasePlayer={purchasePlayer}></Player>)
                
            }

       
 
            
        </div>
    );
};

export default AvailablePlayers;

