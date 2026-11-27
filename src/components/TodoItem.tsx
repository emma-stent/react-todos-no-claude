import type {Todo} from "../types.ts";

type TodoItemProps = {
    todo: Todo;
    completeTodo: any;
}

const TodoItem = ({todo, completeTodo}: TodoItemProps)=> {
    return (
        <li>
            <span style={todo.isComplete ? {textDecoration: "line-through"} : {textDecoration: "none"}}>{todo.text}</span>
            <input type={"checkbox"} onChange={()=>completeTodo(todo.id)} />
        </li>
    )
}

export default TodoItem;