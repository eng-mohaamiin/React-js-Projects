import { createSlice } from "@reduxjs/toolkit";


let getInitialTodo = ()=>{
    const localTodoList = window.localStorage.getItem('todoList');
    if (localTodoList) {
     return JSON.parse(localTodoList);
  }
  
//   window.localStorage.setItem("todoList",JSON.stringify([]))
  return [];
}


let initialValue = {
    todoList: getInitialTodo(),
    
}


    let toDoSlice = createSlice({
    // addTodoitems 
    name: "todo",
    initialState: initialValue,
    reducers: {
        addTodo: (state,action)=>{
            // action.payload  we will actually add add our todo means
            //  the values title and status 
            state.todoList.push(action.payload)

            let todoList = window.localStorage.getItem("todoList")
            if(todoList){
                let todoListArray = JSON.parse(todoList)
                todoListArray.push({
                    ...action.payload
                });
                // localStorage geeyy 
                window.localStorage.setItem("todoList", JSON.stringify(todoListArray));
            }
            
        },
        // delete todo list
        deleteTdo:(state,action) =>{
            // we need to actually get all the to do from the local stroge 
            let todoList = window.localStorage.getItem("todoList")
            if(todoList){
                let todoListArray = JSON.parse(todoList)
                todoListArray.forEach((todo,index)=>{
                //    payload  will actually pass this id which one we want to delete
                    if(todo.id === action.payload){
                        todoListArray.splice(index,1)
                        console.log("this slcie ", todo)
                    }
                    window.localStorage.setItem("todoList", JSON.stringify(todoListArray))
                    state.todoList = todoListArray
                })
            }
        },
        // update todo list 

        updateTodo: (state,action) =>{
            let todoList = window.localStorage.getItem("todoList")
            let todoListArray = JSON.parse(todoList)
            todoListArray.forEach((todo,index)=>{
                if(todo.id === action.payload.id){
                    todo.title = action.payload.title;
                }
            })
            window.localStorage.setItem("todoList", JSON.stringify(todoListArray))
            state.todoList = todoListArray
        },
        toggleComplete: (state, action) => {
            //  all todo map ku sameey midka markaas la maraayo id
            //  haduu lamid yahay midka hadda lasoo baasi doono todo sideed iigu soo 
            //  celi ka dib complete waxaad ka dhigta midka hada uu yahaya cagsigiisa
            //   micha hduu false yahay true ka dhig hadii true yahay false ka dhig ka
            const todoList = state.todoList.map((todo) => {
                if (todo.id === action.payload) {
                    return {
                        ...todo,
                        complete: !todo.complete,
                    };
                }
                return todo;
            });
            state.todoList = todoList;
            window.localStorage.setItem("todoList", JSON.stringify(todoList));
        }

    }
})

export const { addTodo, deleteTdo, updateTodo,toggleComplete } = toDoSlice.actions;
export default toDoSlice.reducer