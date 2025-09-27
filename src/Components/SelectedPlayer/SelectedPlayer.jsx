import React from 'react';

const SelectedPlayer = ({playerGet,removePlayer}) => {
    console.log(playerGet)
    return (
        <div className='border-2 mt-5 border-gray-300 p-3 flex justify-between items-center rounded-xl'>
                <div className='flex items-center'>
                    <img src={playerGet.player_image} className='h-[50px] w-[50px] rounded-xl' alt="" />
                    <div className='ml-2'>
                        <h1>{playerGet.player_name}</h1>
                        <p className='text-xs'>{playerGet.bating_style}</p>
                    </div>
                </div>
                <div onClick={()=>removePlayer(playerGet)}>
                    <img src="https://i.ibb.co.com/Y4zgZF8Z/Frame.png" alt="" />
                </div>
            </div>
    );
};

export default SelectedPlayer;