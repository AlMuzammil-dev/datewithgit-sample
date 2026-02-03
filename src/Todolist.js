import React from 'react'

const Todolist = ({todos}) => {
  return (
    <div>
      <ul>
        {todos.map((t)=>(
            <li key={t.id}>{t.text}</li>
        ))}
      </ul>
    </div>
  )
}

export default Todolist
