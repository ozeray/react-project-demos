import { useState } from "react";
import "./style.css";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    setTodos(
      todos.concat({
        name: input,
        id: Math.random() * 10,
      })
    );
    setInput("");
  };

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  return (
    <div className="container">
      <input
        name="todo-name"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Todo name"
      />
      <button onClick={handleAdd}>Add Todo</button>

      <ul className="todo-list">
        {todos.map(({name, id}) => (
          <li key={id} className="todo">
            {name} <button className="close" onClick={() => deleteTodo(id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
