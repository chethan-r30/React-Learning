import { useState } from "react";

export default function LikeButton(){

    let [isliked, setIsLiked] = useState(false);
    let [clicks, setClicks] = useState(0);

     function toggleLike(){
        setIsLiked(!isliked);
        setClicks(clicks + 1);
     }
     let likestyle={
        color: isliked ? "red" : "grey",
        fontSize: "30px",
        cursor: "pointer"
     }
    return(<div>
        <p>Clicks: {clicks}</p>
        <p onClick={toggleLike} style={likestyle}>
            {isliked ? (<i class="fa-solid fa-heart"></i>) : (<i class="fa-regular fa-heart"></i>)}
        </p>
    </div>)
}
