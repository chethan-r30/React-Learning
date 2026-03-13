import { useEffect } from 'react';
import { useState } from 'react';

export default function Joker() {
    const URL = "https://official-joke-api.appspot.com/random_joke";

    let [joke, setJoke] = useState({
        setup: "",
        punchline: ""
    });

    const getnewjoke = async() => {
        const response = await fetch(URL);
        const data = await response.json();
        console.log(data);
        setJoke({
            setup: data.setup,
            punchline: data.punchline
        });
    }
    useEffect(function getFirstJoke() {
        getnewjoke();
    }, [])

    
    return (
        <div>
            <h1>Joker</h1>
            <h2>{joke.setup}</h2>
            <h2>{joke.punchline}</h2>
            <button onClick={getnewjoke}>Get New Joke</button>
        </div>
    )
}