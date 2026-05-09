import React, { useState } from "react";
// import "./index.css";
import { useEffect } from "react";

const TodoList = () => {
  // todo wuxuu kuuu hayaa input  qiimihiisa
  let [todo, setTodo] = useState("");
  //   todoLists waa meesha lagu keydinaayo inpput  qiimihisa
  let [todoList, setTodos] = useState([]);
  console.log(todoList);
  // function handleInput
  let handleInput = (e) => {
    setTodo(e.target.value);
  };

  let addToDoList = () => {
    // markoo inputka wax ku jiro lee ku dard
    if (todo.trim()) {
      let newTodoList = {
        id: Date.now(),
        todo: todo,
        complete: false,
      };

      //   setTodos([newTodoList], ...todoList);
      setTodos([newTodoList, ...todoList]); 

      setTodo("");
    }
  };

  //  setitem  from localStorage

  useEffect(() => {
    if (todoList.length > 0) {
      localStorage.setItem("todos", JSON.stringify(todoList));
    }
  }, [todoList]);
  

//   getitem from localStorage 
  useEffect(() => {
    let todoStored = JSON.parse(localStorage.getItem("todos"));
    if (todoStored) {
      setTodos(todoStored);
    }

    // mar walbo oo qofka refresh uu dhaho wuu inuu heli kara []
  }, []);

//   delete 
  let delteToDoList = (id) => {
    let updateToDoList = todoList.filter((todo) => todo.id !== id);
    console.log("lama mid aha");
    setTodos(updateToDoList);
  };

//   complete 
let toggleComplete  = (id)=>{
    
    let updateTodosList = todoList.map((todo) =>
    // ku dul wareeg todoList dhamaan midka markaas  la maraayo 
    // ama clickta la siiya idgiisa iyo idga lasoo baasay ma isku mid baa
    // ...todo micnaha waxii  data hore meesha ha iiyaalan kaliya 
    // waxaa wax ka  badashaa complete complet: !todo.complete 
    // hadii ay dhici weyso in uu id la mid noqdo midka aan clickata
    // siiyay data sidee iigu soo celi
      todo.id === id ? { ...todo, complete: !todo.complete } : todo
    );
    // console.log(id)
    setTodos(updateTodosList);
}




  return (
    <div>
      <div className="container">
        <h3>Todo list</h3>
        <div className="container-input-btn">
          <div className="input-group">
            <input
              type="text"
              placeholder="Wht is the task today?"
              onChange={handleInput}
              value={todo}
            />
            {/* addToDoList  */}
            <span onClick={addToDoList}  className="span">
              Add
            </span>
          </div>
        </div>
        {/* lists  */}
        <ul className="ul">
          {todoList.map((todo) => (
            <li key={todo.id}   className="li" style={{backgroundColor: todo.complete ? " #c5aeff" : "#8672ff"}}>
             <span style={{
                textDecoration: todo.complete ? "line-through" : "none",
                cursor: "pointer",
                
             }} className="spantwo" onClick={()=> toggleComplete(todo.id)}>
                {todo.todo}

             </span>
             {/* delete  */}
              <i onClick={() => delteToDoList(todo.id)}className="fa fa-trash"></i>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;
