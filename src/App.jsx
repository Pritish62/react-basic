import './App.css'
import ProductTab from './productTab'
import Button from './Button'
import { Form } from './form'
import Count from './Count'
import LikeButton from './LikeButton'
import LudoBoard from './LudoBoard'
import ToDoList from './ToDoList'
import Lottery from './Lottery.jsx'
import { sum } from './helper.js'

function App() {
  let winCondition =  (ticket) => {
    return ticket.every((num) => num === ticket[0] )
    }
  return (
   <>
    {/* <MsgBox name="pritish" textColor="red" />
    <MsgBox name="sachin" textColor="yellow" /> */}

    {/* <ProductTab/> */}
    
    <Lottery n={3}   winCondition={winCondition}/>
       </>
  )
}

export default App
