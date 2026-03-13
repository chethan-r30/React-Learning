import { useState } from "react";
import "./comment.css";
import CommentsForm from "./commentsForm";

export default function ShowComment() {
    let[comment, setComment] = useState([
        {
            username: "gchgchgc",
            remarks: "sdfghjk",
            rating: 5
        }
    ]);

    function addnewComment(newComment){
        setComment([...comment, newComment]);
        console.log(comment);
    }
    return (

        <>
        <div>
            <h2>Show Comment</h2>
            {comment.map((c,idx) => {
                return (
                    <div className="comment" key={idx}>
                        <span>{c.remarks}</span>
                        &nbsp;&nbsp;
                        <span>Rating:{c.rating}</span>
                        <br/><br/>
                        <span>-{c.username}</span>
                    </div>
                )
            })}
        </div>
        <hr /><hr />
        <div>
            <h2>Add Comment</h2>
            <CommentsForm addnewComment={addnewComment}/>
        </div>
        </>
        
    )
}