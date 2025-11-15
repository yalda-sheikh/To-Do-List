import { createContext , useState} from "react";
import { v4 as uuidv4 } from 'uuid';

export let Newcontext = createContext()

export function AppDataProvider({children}){
    let [todos , setTodos] = useState([
        {name : 'eating' , statuse : false , id : uuidv4()},
        {name : 'work' , statuse : true , id : uuidv4()},
        {name : 'movie' , statuse : false , id : uuidv4()}
    ]);

    function statuseHandler(todoId){
        let updatedTodo = todos.map(
            (item)=>{
                if (item.id == todoId ){
                    item.statuse = !item.statuse
                    return item
                }
                return item


            }
        )
        setTodos(updatedTodo)


    }

    function addTodo(){
        // console.log(event.key)
        if (event.target.value == ''){

        }else{
            if(event.key == "Enter"){
                let newTodo =  {name : event.target.value , statuse : false , id : uuidv4()}
                setTodos([...todos , newTodo])
                event.target.value = ''
            }

        }

    }

    function removeTodoHandler(todoId) {
        // console.log(todoId)
        let updatedTodo2 = todos.filter(
            (item)=>{
                return item.id != todoId

            }
        )
        setTodos(updatedTodo2)

    }
    function changeHandler(todoId , newTitle){
        let editedTodo = todos.map(
            (item)=>{
              if(  item.id == todoId){
                item.name = newTitle
                return item
              }
              return item

            }
        )
        setTodos(editedTodo)

    };


    return(
        <Newcontext.Provider value={{statuseHandler, changeHandler,removeTodoHandler ,addTodo, todos }}>
            {children}
        </Newcontext.Provider>
    )
}
