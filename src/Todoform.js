import React, { useState } from 'react'

const Todoform = ({addtodo}) => {
    const[todo,setTodo]=useState("");
  return (
    <div>
      <input type="text" 
      value={todo} 
      onChange={(e)=>setTodo(e.target.value)} 
      />
      <button onClick={()=>{addtodo(todo);setTodo("")}}>Add</button>
      
    </div>
  )
}

export default Todoform
