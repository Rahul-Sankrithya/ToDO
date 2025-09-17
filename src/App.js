import logo from "./logo.svg";
import "./App.css";
import { use, useState } from "react";

function App() {
  const [ToDo, setTodo] = useState([{}]);
  const [newtodo, setnewtodo] = useState("");
  const handleOnChange = (e) => {
    setnewtodo(e.target.value);
  };
  const handleOnSubmit = (e) => {
    e.preventDefault();
    if (newtodo.trim() === "") {
      alert("Task can not be empty");
      return;
    }
    const newtask = {
      id: Date.now(),
      title: newtodo.trim(),
      completed: false,
    };
    setTodo([...ToDo, newtask]);
    setnewtodo("");
  };
  const handlecheckboxChange = (id) => {
    const updatedTodos = ToDo.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTodo(updatedTodos);
  };
  const handleOnDelete = (id) => {
    const deleteTask = ToDo.filter((task) => task.id !== id);
    setTodo(deleteTask);
  };
  return (
    <div className="App">
      <div className="Todo-wrapper">
        <h1>TODO</h1>
        <div className="todoform">
          <form>
            <input
              type="text"
              placeholder="Enter the task..."
              value={newtodo}
              onChange={handleOnChange}
            />
            <select>
              <option>TODO</option>
              <option>COMPLETED</option>
            </select>
            <button onClick={handleOnSubmit}>ADD</button>
          </form>
        </div>
        <div className="TodoList">
          {ToDo.map((task) => (
            <div className="todoitem">
              <span className={task.completed ? "completed" : ""}>
                {task.title}
              </span>
              <span className="align">
                {task.title && (
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handlecheckboxChange(task.id)}
                  />
                )}
                {task.title && (
                  <button onClick={() => handleOnDelete(task.id)}>
                    Delete
                  </button>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default App;
