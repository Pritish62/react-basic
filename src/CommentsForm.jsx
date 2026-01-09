import { useState } from "react"
import "./CommentForm.css"

export default function ({addNewComment}) {
    const [formData, setFormData] = useState({
        username: "",
        remarks: "",
        rating: ""
    });

    const handelFormData = (event) => {
        setFormData((currData) => {
            return { ...currData, [event.target.name]: event.target.value }
        })
    }
    const handelSubmit = (event) => {
        event.preventDefault();
        console.log(formData)
        addNewComment(formData)
        console.log("comment is added")
        setFormData({
        username: "",
        remarks: "",
        rating: ""
    })
    }
    return (
        <div className="CommentsForm">
            <form action="" onSubmit={handelSubmit}>
                <label htmlFor="username">Your Username</label>
                <br />
                <input
                    type="text"
                    id="username"
                    placeholder="@pritish28"
                    name="username"
                    value={formData.username}
                    onChange={handelFormData} 
                    />
                <br /><br />
                <label htmlFor="remark">Write remark </label>
                <br />
                <textarea
                    id="remark"
                    placeholder="Product was very good"
                    name="remarks"
                    value={formData.remarks}
                    onChange={handelFormData}
                ></textarea>
                <br /><br />

                <label htmlFor="rating">Rate the Product</label>
                <br />
                <input
                    type="number"
                    min={1} max={5}
                    id="rating"
                    name="rating" 
                    value={formData.rating}
                    onChange={handelFormData}
                    />
                    
                <br /><br />

                <button>Add Comment</button>
            </form>
        </div>
    )
}