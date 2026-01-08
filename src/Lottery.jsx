import { useState } from "react"
import "./Lottery.css"
import { Ticket } from "./Ticket";
import { genRanNum, sum } from "./helper"
import Button from "./Button.jsx"

export default function Lottery({n=3, winCondition}) {

    let [ticket, setTicket] = useState(genRanNum(n));
    let isWinning = winCondition(ticket);

    let newTicket = () => {
        setTicket(genRanNum(n));
    }
    return (
        <div className="lotteryGame">
            <h1 style={{color: "white"}} >Lottery Game</h1>
            <div className="ticket">
                <Ticket ticket={ticket}/>
            </div>
            <br />
            <Button newTicket={newTicket}/>
            <h3  style={{color: "white"}} >{isWinning && "congratulation you won"}</h3>
        </div>
    )
}

