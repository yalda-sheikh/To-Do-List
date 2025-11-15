import React, { useContext } from 'react'
import TodoItem from './TodoItem'
import { Newcontext } from './Newconext'

function TodoList() {
  let {todos} = useContext(Newcontext)
  return (
    <div>
      <ul className="list-reset">
        {
            todos.map(
                (todo , index) => <TodoItem  key={index}  todo = {todo} />
            )
        }
        </ul>
    </div>
  )
}

export default TodoList
