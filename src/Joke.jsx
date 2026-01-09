import { useEffect, useState } from "react";
import './Joke.css'


export default function Joke() {

    const [joke, setJoke] = useState({});

    const url = "https://official-joke-api.appspot.com/random_joke"
    const jokeBtnHandel = async () => {
        const response = await fetch(url);
        const newJoke = await response.json();
        setJoke({
            setup: newJoke.setup, punchline: newJoke.punchline
        }
        )
    }

    useEffect(() => {
        async function getFistJoke() {
            const response = await fetch(url);
            const newJoke = await response.json();
            setJoke({
                setup: newJoke.setup, punchline: newJoke.punchline
            }
            )
        }
        getFistJoke();
    }, [])

    return (
        <div className="Joke">
            <h1>JOKER! </h1>
            <h3>{joke.setup}</h3>
            <h3>{joke.punchline}</h3>
            <button onClick={jokeBtnHandel}>New Joke</button>
        </div>
    )
}