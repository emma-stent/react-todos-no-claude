import type {Todo} from "../types.ts";
import TodoItem from "./TodoItem.tsx";

export type TodoListProps = {
    todos: Todo[];
    completeTodo: any
}

const TodoList = ({todos, completeTodo}: TodoListProps) => {
    return (
        <ul>
            {todos.map((todo) => (<TodoItem key={todo.id} todo={todo} completeTodo={completeTodo}/>))}
        </ul>
    )
}

export default TodoList