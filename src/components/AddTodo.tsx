import {useState} from "react";
import TodoButton from "./TodoButton.tsx";

type AddTodoProps = {
    addTodo: (text: string) => void;
}


const AddTodo = ({ addTodo }: AddTodoProps) => {
    const[newTodoText, setNewTodoText] = useState("");
    const handleChange = (e: any) => setNewTodoText(e.target.value)
    const handleSubmit = (e: any) => {
        e.preventDefault();

        if (newTodoText.trim()==="") {
            return;
        }

        addTodo(newTodoText);
        setNewTodoText("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input value={newTodoText} onChange={handleChange} />
            <TodoButton></TodoButton>
        </form>
    )
}

export default AddTodo