
import { Suspense, useState } from 'react'
import './App.css'
import AvailablePlayers from './Components/AvailablePlayers/AvailablePlayers'
import Banner from './Components/Banner/Banner'
import Navbar from './Components/Navbar/Navbar'
import SelectedPlayers from './Components/SelectedPlayers/SelectedPlayers'

import { ToastContainer } from 'react-toastify';



const fetchPlayers = async () =>{
  const res = await fetch("/Players.json")
  return  res.json()
}
const playersPromise = fetchPlayers()




function App() {
  const [toggle,setToggle]=useState(true)
  const [amount,setAmount]=useState(1000000000)
  const [purchasePlayer,setPurchasePlayer]= useState([])
  console.log(purchasePlayer)

  const removePlayer=(playerName)=>{
    //console.log(playerName)
   const newPurchase=purchasePlayer.filter(ownplayer=>ownplayer.player_name!==playerName.player_name)
   setPurchasePlayer(newPurchase)
   const newAmount=Number(playerName.price.split("USD").join("").split(",").join(""))
   setAmount(amount+newAmount)

  }
  
  

  return (
    <>
    <Navbar amount={amount}></Navbar>
    <Banner></Banner>

    <div className='w-10/12 mx-auto mb-4'>
    <div className=' flex justify-between items-center'>
    <p>{toggle===true?"Available Players":`Selected Player (${purchasePlayer.length})/6 `}</p>
    <div>
      <button className={`btn border-r-black ${toggle===true?"bg-[#E7FE29]":""}`} onClick={()=>setToggle(true)}>Available</button>
      <button className={`btn  ${toggle===false?"bg-[#E7FE29]":""}`} onClick={()=>setToggle(false)}>Selected ({purchasePlayer.length})</button>
    </div>


    </div>
    </div>
    
    <Suspense fallback={<h3>Loading.......</h3>}>
    {
      toggle===true?<AvailablePlayers playersPromise={playersPromise} setAmount={setAmount} amount={amount} 
       setPurchasePlayer={setPurchasePlayer} purchasePlayer={purchasePlayer}></AvailablePlayers>:
      <SelectedPlayers purchasePlayer={purchasePlayer} removePlayer={removePlayer}></SelectedPlayers>

    }
    

    </Suspense>

    <ToastContainer/>
    
    
     
    </>
  )
}

export default App







