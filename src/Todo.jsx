import { useState } from "react"


export const Todo = () => {
    const [newTodo, setNewTodo] = useState('')
    const [todos, setTodos] = useState([])

    const handleSubmit = (e) => {
        e.preventDefault();

        if(newTodo) {
            setNewTodo('')
            setTodos([...todos, {text: newTodo, completed: false}]) 
        }
    }

    const handleDelete = (index) => {
        setTodos(prev => prev.map((todo, i) => i === index ? { ...todo, completed: true } : todo));
    }

  return (
    <>  
        <h1>Todo App Creation</h1>
        <form onSubmit={handleSubmit}>
                <label>
                    Enter Your Todo Name :- <input type="text" defaultValue={newTodo} onChange={(e) => setNewTodo(e.target.value)}/>
                </label>
                <button type="submit" style={{marginLeft: 5}}>Add Todo</button>
        </form>

        <h1>Todo List</h1>
        <ul>
            {
                todos.map((ele, index) => {
                  return(
                            <>
                                <li key={index} style={{textDecoration: ele.completed ? 'line-through' : 'none'}}>{ele.text}</li>
                                <button type="button" onClick={() => handleDelete(index)}>Delete</button>
                            </>
                        )
                })
            }
        </ul>
    </>
  )
}
