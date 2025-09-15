"use client";

import { useState } from "react";
import "./index.css";
import ShortUniqueId from "short-unique-id";

export default function Home() {
  const [state, setState] = useState("All");
  const [todos, SetTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const uid = new ShortUniqueId();

  const handleChangeAllButton = () => {
    setState("All");
  };

  const handleChangeActiveButton = () => {
    setState("Active");
  };

  const handleChangeCompletedButton = () => {
    setState("Completed");
  };
  const handleInputValue = (event) => {
    setInputValue(event.target.value);
  };
  const handleAddButton = () => {
    const uidWithTimestamp = uid.stamp(32);

    SetTodos([
      ...todos,
      { todo: inputValue, status: "Active", id: uidWithTimestamp },
    ]);
    setInputValue("");
  };
  const toggleTodo = (id) => {
    SetTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              status: todo.status === "Active" ? "Completed" : "Active",
            }
          : todo
      )
    );
  };
  const taskCount = todos.filter((todo) => todo.status === "Completed").length;
  const taskDelete = (id) => {
    SetTodos(todos.filter((todo) => todo.id !== id));
  };
  const taskClear = () => {
    SetTodos(todos.filter((todo) => todo.status !== "Completed"));
  };
  const filteredTodo =
    state == "All" ? todos : todos.filter((item) => item.status == state);

  return (
    <div className="bdy">
      <div className="box">
        <div className="container">
          <h1 className="title">To-Do list</h1>
          <div className="text">
            <input
              onChange={handleInputValue}
              className="input"
              value={inputValue}
              placeholder="  Add a new task..."
            ></input>
            <button onClick={handleAddButton} className="btn">
              Add
            </button>
          </div>
          <div className="angilal">
            <button
              onClick={handleChangeAllButton}
              style={{
                backgroundColor: state === "All" ? " #3c82f6" : " #f3f4f6",
              }}
              className="all ugs"
            >
              All
            </button>
            <button
              onClick={handleChangeActiveButton}
              style={{
                backgroundColor: state === "Active" ? " #3c82f6" : " #f3f4f6",
              }}
              className="active ugs"
            >
              Active
            </button>
            <button
              onClick={handleChangeCompletedButton}
              style={{
                backgroundColor:
                  state === "Completed" ? " #3c82f6" : " #f3f4f6",
              }}
              className="comp ugs"
            >
              Completed
            </button>
          </div>
          <div>
            {filteredTodo.length == 0 ? (
              <div className="anhaar">No tasks yet. Add one above!</div>
            ) : (
              filteredTodo.map((todo) => {
                return (
                  <div className="taskNew" key={todo.id}>
                    <input
                      className="taskCheck"
                      type="checkbox"
                      checked={todo.status === "Completed"}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <p className="taskText">{todo.todo}</p>
                    <button
                      className="taskDelete"
                      onClick={() => taskDelete(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                );
              })
            )}
          </div>
          <div className="footerItem">
            <span>
              {taskCount} of {todos.length} tasks completed
            </span>
            <button className="clear" onClick={taskClear}>
              Clear completed
            </button>
          </div>
        </div>
        <div className="footer">
          <span>Powered by</span>
          <span className="pinecone">Pinecone academy</span>
        </div>
      </div>
    </div>
  );
}
