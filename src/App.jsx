import './App.css'
import ProductTab from './productTab'
import Button from './Button'
import  Form  from './FromChapter.jsx'
import Count from './Count'
import LikeButton from './LikeButton'
import LudoBoard from './LudoBoard'
import ToDoList from './ToDoList'
import Lottery from './Lottery.jsx'
import { sum } from './helper.js'
import CommentsForm from './CommentsForm.jsx'
import Comment from './Comment.jsx'
import Joke from './Joke.jsx'

function App() {
  let winCondition =  (ticket) => {
    return ticket.every((num) => ticket[0] === 0 )
    }
  return (
   <>
    {/* <MsgBox name="pritish" textColor="red" />
    <MsgBox name="sachin" textColor="yellow" /> */}

    <LikeButton/>
    
    
    
       </>
  )
}

export default App
