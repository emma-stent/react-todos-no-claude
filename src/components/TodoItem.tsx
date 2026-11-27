import type {Todo} from "../types.ts";

type TodoItemProps = {
    todo: Todo;
}

const TodoItem = ({todo}: TodoItemProps)=> {
    return (
        <li>{todo.text}</li>
    )
}

export default TodoItem;