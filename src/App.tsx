import { useState } from 'react'
import './App.css'
import TodoList from "./components/TodoList.tsx";

function App() {
  const [todos, setTodos] = useState([{text: "Todo 1", id: 1, isComplete: false}])

  return (
      <>
          <TodoList todos={todos} />
      </>
  )
}

export default App
