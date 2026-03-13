import './Ticket.css'
import TicketNum from './ticketNum'

export default function Ticket({ticket}){
    return (
      <div className='Ticket'>
        <h3>Ticket</h3>
        {ticket.map((num,index)=>
        <TicketNum key={index} num={num} />)}
      </div>
    )
}