import React from 'react';
import SelectedPlayer from '../SelectedPlayer/SelectedPlayer';

const SelectedPlayers = ({purchasePlayer,removePlayer}) => {
    return (
        <div className='w-10/12 mx-auto'>
            {
                purchasePlayer.map(playerGet=><SelectedPlayer playerGet={playerGet} removePlayer={removePlayer}></SelectedPlayer>)
            }
            
        </div>
    );
};

export default SelectedPlayers;