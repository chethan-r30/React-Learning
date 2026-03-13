import { useState } from 'react'
export default function ludoBoard() {
    const [Moves, setMoves] = useState({ blue: 0, yellow: 0, green: 0, red: 0 });
    let [arr, setArr] = useState(["No moves yet!"]);

    let updateBlue = () => {
        setMoves({ ...Moves, blue: Moves.blue + 1 });
        setArr((prevArr) =>{return
          [...prevArr, "Blue moved!"]});
        } 
    
    let updateYellow = () => {
        setMoves({ ...Moves, yellow: Moves.yellow + 1 });
        setArr((prevArr) =>{return
          [...prevArr, "Yellow moved!"]});
    }
    let updateGreen = () => {
        setMoves({ ...Moves, green: Moves.green + 1 });
        setArr((prevArr) =>{return
          [...prevArr, "Green moved!"]});
    }
    let updateRed = () => {
        setMoves({ ...Moves, red: Moves.red + 1 });
        setArr((prevArr) =>{return
          [...prevArr, "Red moved!"]});
    }
    return(<div>
        <p>Game begins!</p>
        <p>{arr}</p>
        <div className="board">
            <p>Blue Moves : {Moves.blue} </p>
            <button style={{backgroundColor:'blue'} } onClick={updateBlue}>+1</button>
            <p>Yellow Moves : {Moves.yellow} </p>
            <button style={{backgroundColor:'yellow',color:'black'}} onClick={updateYellow}>+1</button>
            <p>Green Moves :{Moves.green} </p>
            <button style={{backgroundColor:'green'}} onClick={updateGreen}>+1</button>
            <p>Red Moves : {Moves.red} </p>
            <button style={{backgroundColor:'red'}} onClick={updateRed}>+1</button>
        </div>
    </div>)
}