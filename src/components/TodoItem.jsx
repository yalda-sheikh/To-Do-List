import React, { useContext, useState } from 'react'
import DeleteTodo from './DeleteTodo'
import EditTodo from './EditTodo'
import { Newcontext } from './Newconext'

function TodoItem({ todo }) {
  let {statuseHandler , changeHandler} = useContext(Newcontext)

  let [editMode , setEditMode] = useState(false)
  function closeInput (){
    if(event.key == 'Enter'){
      
      changeHandler(todo.id , event.target.value)
      setEditMode(false)
    }
    



  }




  return (
    <div>
                          <li className="relative flex items-center justify-between px-2 py-6 border-b">
                            {
                              editMode ? <input className="w-full px-2 py-3 border rounded outline-none border-grey-600" defaultValue={todo.name} onKeyDown={()=> {closeInput(event)}}></input> : (
                                <div>
                                                                  <div>
                                <input type="checkbox" className="" checked={todo.statuse} onChange={()=>{statuseHandler(todo.id)}}/>
                                <p  className={`inline-block mt-1 ml-2 text-gray-600 ${todo.statuse? "line-through" : ""} `}> {todo.name} </p>
                            </div>
                            <button type="button" className="absolute right-0 flex items-center space-x-1">
                                <DeleteTodo todo={todo} />
                                <EditTodo setEditMode = {setEditMode}/>
                            </button>
                                </div>

                              )
                            }

                        </li>
    </div>
  )
}

export default TodoItem
