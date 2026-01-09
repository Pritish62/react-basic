import { useState } from "react"
import './From.css'

export default function Form() {
    let [Form, setForm] = useState(
        {
            username: "",
            email: "",
            password: ""
        }
    );

    function handelInputChange(event) {
        setForm({
            ...Form,
            [event.target.name]: event.target.value
            })
           
    }
    function handelSubmit(event) {
        event.preventDefault();
        setForm({
            username: "",
            email: "",
            password: ""
        })
         console.log(Form);
    }
    return (
        <div className="Form">
            <form onSubmit={handelSubmit }>
                <label htmlFor="username">Enter Full Name</label>
                <input type="text" style={{ color: "black" }} name="username" onChange={handelInputChange} id="username" value={Form.username}/>
                <label htmlFor="email">email</label>
                <input type="email" style={{ color: "black" }} name="email" onChange={handelInputChange} id="email" value={Form.email} />
                <label htmlFor="password">password</label>
                <input type="password" style={{ color: "black" }} name="password"onChange={handelInputChange} id="password" value={Form.password} />
                <button>submit</button>
            </form>
        </div>
    )
}