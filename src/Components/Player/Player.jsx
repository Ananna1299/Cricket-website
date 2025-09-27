import React, { useState } from 'react';
import userImg from "../../assets/user-1.png"
import flagImg from "../../assets/report-1.png"
import { toast } from 'react-toastify';


const Player = ({player,setAmount,amount,setPurchasePlayer,purchasePlayer}) => {
    const [playerSelect,setPlayerSelect]=useState(false)

    const handleSelectPlayer=(playerprice,player)=>{
        setPlayerSelect(true)
        const newAmount=Number(playerprice.split("USD").join("").split(",").join(""))
        if (amount<newAmount){
            toast("Not enough coins")
            return
        }
        if(purchasePlayer.length===6){
          toast("Already 6 Player Selected")
          return
            


        }
        setAmount(amount- newAmount)
        const newAddedPlayer=[...purchasePlayer,player]
        setPurchasePlayer(newAddedPlayer)



    }
   
    return (
            <div className="card bg-base-100  shadow-sm p-4">
      <figure>
        <img
          src={player.player_image}
          alt="Shoes"
          className="w-full h-[300px] object-cover"
        />
      </figure>
      <div className="mt-4">
        <div className="flex">
          <img src={userImg} alt="" />
          <h2 className="card-title ml-2">{player.player_name}</h2>
        </div>
        <div className="flex justify-between mt-4 border-b-1 border-gray-400 pb-2">
          <div className="flex items-center ">
            <img className="w-[20px] h-[20px]" src={flagImg} alt="" />
            <span className="ml-2">{player.player_country}</span>
          </div>

          <button className="btn">{player.playing_role}</button>
        </div>

        <div className="flex justify-between font-bold">
          <span>Rating</span>
          <span>{player.rating}</span>
        </div>
        <div className="flex justify-between mt-4">
          <span className="font-bold">{player.bating_style}</span>
          <span>{player.bowling_style}</span>
        </div>

        <div className="card-actions mt-4 flex justify-between items-center">
          <p className="font-bold">Price: ${player.price}</p>
          <button className="btn" onClick={()=>handleSelectPlayer(player.price,player)} disabled={playerSelect}>{
            playerSelect===false?"Choose Player":"Selected"
            }
          </button>
        </div>
      </div>
    </div>
    );
};

export default Player;