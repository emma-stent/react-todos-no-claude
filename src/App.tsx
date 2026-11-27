import { useState } from 'react'
import './App.css'
import TodoList from "./components/TodoList.tsx";
import AddTodo from "./components/AddTodo.tsx";

function App() {
  const [todos, setTodos] = useState([{text: "Todo 1", id: "1", isComplete: false}, {text: "Todo 2", id: "2", isComplete: false}])
  const addTodo = (text: string) => {
      setTodos((prev) => [{text: text, id: crypto.randomUUID(), isComplete: false }, ...prev]);
  }
  const completeTodo = (id: string) => {
      const newTodos = todos.map((todo) => {
          if (todo.id === id) {
              console.log(todos)
              return {
                  ...todo, isComplete: !todo.isComplete,
              }
          } else {
              return todo;
          }
      });
      setTodos(newTodos);
      console.log(newTodos);
  }

  return (
      <>
          <AddTodo addTodo={addTodo} />
          <TodoList todos={todos} completeTodo={completeTodo} />
      </>
  )
}

export default App
