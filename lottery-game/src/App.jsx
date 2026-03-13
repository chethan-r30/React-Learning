import { useState } from 'react'
import './App.css'
import Lottery from './Lottery'
import TicketNum from './ticketNum'
import Ticket from './Ticket'

function App() {
 

  return (
   <>
   <Lottery n={4} winnningsum={18}/>
   </>
  )
}

export default App
