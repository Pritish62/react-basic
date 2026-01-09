import { useState } from "react"
import './Comment.css'
import CommentsForm from "./CommentsForm"

export default function Comment() {
    const [comments, setComment] = useState([{
        username: "pritish",
        remarks: "good work",
        rating: 4
    }])

    let addNewComment = (comment) => {
        setComment((currComment) => {
            return [...currComment, comment]
        })
    }
    return (
        <div>
            <h2 style={{ color: "white" }}>All review </h2>
            {comments.map((comment, idx) => (
                <div className="comment" key={idx}>

                    <span>{comment.remarks}</span>
                    &nbsp;
                    <span>(rating= {comment.rating})</span>
                    <br />
                    <span>@{comment.username}</span>
                    
                </div>
            ))}

            <CommentsForm addNewComment={addNewComment} />
        </div>
    )
}