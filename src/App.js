import { useState } from "react";
import "./App.css"
import Todoform from "./Todoform";
import Todolist from "./Todolist";

function App() {
  const[todos, setTodos]=useState([])

  const addtodo=(newTodoText)=>{
    if(!newTodoText.trim()) return;

    const newTodo={
      id: Date.now(),
      text:newTodoText,
    };

    setTodos([...todos, newTodo])

  }
  return (
    <div>
    
     <Todoform addtodo={addtodo}/>
     <Todolist todos={todos}/>

    </div>
  );
}

export default App;
