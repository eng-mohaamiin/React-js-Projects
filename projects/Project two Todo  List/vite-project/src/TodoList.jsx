import React, { useEffect, useState } from "react";
import "./index.css";
const TodoList = () => {
  //  wuxuu kuuu hayaa input  qiimihiisa
  let [todo, setTodo] = useState("");
    //  waa meesha lagu keydinaayo inpput  qiimihisa
  let [todoLists, setToDos] = useState([]);
  console.log(todoLists);
  // function handle
  let handleInput = (e) => {
    setTodo(e.target.value);
  };
  // add to do list
  let addTodoList = () => {
    if (todo.trim()) {
      let newTodoList = {
        id: Date.now(),
        todo: todo,
        complete: false,
      };

      setToDos([...todoLists, newTodoList]);
      setTodo("");
    }
  };

  //  seitem from localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoLists));
  }, [todoLists]);

  //   getitem from localStorage

  useEffect(
    () => {
      let todoStored = JSON.parse(localStorage.getItem("todos"));
      if (todoStored) {
        setToDos(todoStored);
      }
    },
    //   mar walbo oo refresh la dhaho waa in lahelaa
    []
  );

  // delete

  let deleteTodoList = (id) => {
    // todolist walba idgiisa hadii uusan la mid aheyn id
    let updateTodos = todoLists.filter((todo) => todo.id !== id);
    // soo pageka wax iskay badalan ama loogu deltegareyo
    setToDos(updateTodos);
  };

  let toggleCompletet = (id) => {
    let updateTodosList = todoLists.map((todo) =>
      todo.id === id ? { ...todo, complete: !todo.complete } : todo
    );
    setToDos(updateTodosList);
  };

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Add To-list"
          value={todo}
          onChange={handleInput}
        />
        <button onClick={addTodoList}>add</button>
      </div>
      <ul>
        {todoLists.map((list) => (
          <li
            key={list.id}
            style={{
              backgroundColor: list.complete ? "lightgreen" : "",
              marginTop: "30px",
            }}
          >
            <span
              onClick={() => toggleCompletet(list.id)}
              style={{
                textDecoration: list.complete ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {list.todo}
            </span>
            <button onClick={() => deleteTodoList(list.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
