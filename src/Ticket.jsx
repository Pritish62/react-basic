import TicketNum from "./TicketNum"

export function Ticket({ ticket }) {

    return (
        <div>
            <span>Ticket</span>
            <br />
            {ticket.map((num, idx) => {
               return <TicketNum key={idx} num={num} />
})}
        </div>
        )
    
}