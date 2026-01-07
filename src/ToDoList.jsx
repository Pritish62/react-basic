import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';

export default function ToDoList() {
    let [todos, settodos] = useState(["sample task"])
    let [newToDo, setnewToDo] = useState("");
    
    let addNewTask = () => {
         settodos([...todos, newToDo]);
         setnewToDo("");
    }

    let updateToDo = (event) => {
        setnewToDo(event.target.value);
    }
    return (
        <div>
            <input type="text" placeholder="write your task" value={newToDo} onChange={updateToDo} />
            <br />
            <button onClick={addNewTask}>Add Task</button>
            <br /> <br /><br />
            <hr />
            <h4>task ToDo</h4>
            <ul>
                {todos.map((todos) => (
                    <li>{todos}</li>
                ))}
            </ul>
        </div>
    )
}