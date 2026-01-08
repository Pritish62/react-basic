import { useState } from "react"
import "./Lottery.css"
import { genRanNum, sum } from "./helper"

export default function Lottery() {

    let [ticket, setTicket] = useState(genRanNum(3));
    let isWinning = sum(ticket) === 15;

    let newTicket = () => {
        setTicket(genRanNum(3));
    }
    return (
        <div className="lotteryGame">
            <h1 style={{color: "white"}} >Lottery Game</h1>
            <div className="ticket">
                <span>{ticket[0]}</span>
                <span>{ticket[1]}</span>
                <span>{ticket[2]}</span>
            </div>
            <br />
            <button onClick={newTicket}>Buy New Ticket</button>
            <h3  style={{color: "white"}} >{isWinning && "congratulation you won"}</h3>
        </div>
    )
}