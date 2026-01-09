import { useState } from "react"
import './LudoBoard.css'

export default function LudoBoard() {
    let [moves, setMoves] = useState({ Blue: 0, Yellow: 0, Red: 0, Green: 0 });
    
    let [arr, setArr]= useState( ["emty err"]);
        
    let updateBlue = () => {
        // setMoves((prevMoves) => {
        //     return { ...prevMoves, Blue: prevMoves.Blue + 1 };
        // })

        setArr((prevArr) => { 
            return [...prevArr, "blue "]});

    }
    let updateYellow = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, Yellow: prevMoves.Yellow + 1 };
        })
    }
    let updateRed = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, Red: prevMoves.Red + 1 };
        })
    }
    let updateGreen = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, Green: prevMoves.Green + 1 };
        })
    }
    return (
        <div className="ludoboard">
        <h3>{arr}</h3>
            <p>Blue Moves ={moves.Blue}</p>
            <button onClick={updateBlue} style={{ backgroundColor: "blue" }}>+1</button>
            <p>Yellow Moves={moves.Yellow} </p>
            <button onClick={updateYellow} style={{ backgroundColor: "yellow", color: "black" }}>+1</button>
            <p>Red Moves = {moves.Red}</p>
            <button onClick={updateRed} style={{ backgroundColor: "red" }}>+1</button>
            <p>Green Moves ={moves.Green} </p>
            <button onClick={updateGreen} style={{ backgroundColor: "green" }}>+1</button>
        </div>
    )
}