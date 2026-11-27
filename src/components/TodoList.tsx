import type {Todo} from "../types.ts";
import TodoItem from "./TodoItem.tsx";

export type TodoListProps = {
    todos: Todo[];
}

const TodoList = ({todos}: TodoListProps) => {
    return (
        <ul>
            {todos.map((todo) => (<TodoItem todo={todo}/>))}
        </ul>
    )
}

export default TodoList