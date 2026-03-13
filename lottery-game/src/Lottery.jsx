import { useState } from 'react';
import './Lottery.css';
import { genTickets, sum } from './helper';
import Ticket from './Ticket';


export default function Lottery({n=3,winnningsum=15}) {
    let [tickets, setTickets] = useState(genTickets(n));
    let isWinning = sum(tickets) === winnningsum; // Ex condition for winning
    let buyTickets = () => {
        setTickets(genTickets(n));
    }
    return (
        <div className="lottery">
            <h1>Lottery Game</h1>
            <p>Welcome to the Lottery Game! Try your luck and win big prizes!</p>
            <Ticket ticket={tickets}/>
            <br />
            <button onClick={buyTickets}>Buy Tickets</button>
            <h3>{isWinning ? "Congratulations! You won!" : "Better luck next time!"}</h3>
        </div>
    )
}