import { useState } from 'react'
import {Button} from "react-bootstrap"
import "bootstrap/dist/css/bootstrap.min.css"

function TodoList({todo}) {
  return (
    <ul>
      {todo.map((todo, index) => {
        return <li key={index}>{todo}</li>
      })}
    </ul>
  )
}

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  function addTodo() {
    setTodos([...todos, newTodo]);
    setNewTodo("");
  }

  return (
    <div className="m-3">
      <input 
        type="text"
        value={newTodo}
        onChange={(event) => setNewTodo(event.target.value)}
      />
      <Button variant="primary" className="ms-3" onClick={addTodo}>
        Add
      </Button>
      <TodoList todo={todos} />
    </div>
    
  )
}

export default App
