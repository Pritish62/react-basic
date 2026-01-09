import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';
import './ToDoList.css'

export default function ToDoList() {
    let [todos, settodos] = useState([{task: "sample task", id: uuidv4(), isDone: false} ]);
    let [newToDo, setnewToDo] = useState("");
    
    let addNewTask = () => {
         settodos([...todos, {task: newToDo, id: uuidv4()}]);
         setnewToDo("");
    }

    let updateToDo = (event) => {
        setnewToDo(event.target.value);
    }

    let deleteToDo = (id) => {
        settodos(todos.filter((todo) => todo.id != id))
      
    }
    let UpperCaseAll = () => {
        settodos((prevtodo) => 
            prevtodo.map((todo) => {
                return {...todo, task: todo.task.toUpperCase()

                }
            })
        )
        
    }

    let UpperCaseOne = (id) => {
        settodos(
            (prevtodo) => 
                prevtodo.map( (todo) => 
                    todo.id == id ? {...todo, task: todo.task.toUpperCase()} : todo
                )
        )
    }
    let markDone = (id) => {
        settodos(
            (prevtodo) => 
                prevtodo.map( (todo) => 
                    todo.id == id ? {...todo, isDone: true} : todo
                )
        )
    }
    let markAllDone = () => {
        settodos((prevtodo) => 
            prevtodo.map((todo) => {
                return {...todo,isDone: true

                }
            })
        )  
    }

    return (
        <div className="ToDoList">
            <input type="text" placeholder="write your task" value={newToDo} onChange={updateToDo} />
            <br />
            <button onClick={addNewTask}>Add Task</button>
            <br /> <br /><br />
            <hr />
            <h4>task ToDo</h4>
            <ul>
                {todos.map((todos) => (
                    <li key={todos.id}>
                        <span style={todos.isDone ? {textDecoration: "line-through"} : {}} >{todos.task}</span>
                        &nbsp; &nbsp;
                        <button onClick={() => deleteToDo(todos.id)}><span><i className="fa-solid fa-trash"></i></span></button>
                        <button onClick={() => UpperCaseOne(todos.id)}><span>uppercase one</span></button>
                        <button onClick={ () => markDone(todos.id)}>Mark Done</button>
                        </li>
                ))}
            </ul>
            <button onClick={UpperCaseAll}>UpperCaseAll</button>
            <button onClick={markAllDone}>Mark All Done</button>
        </div>
    )
}