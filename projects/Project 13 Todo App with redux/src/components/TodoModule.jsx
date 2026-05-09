import React, { useEffect, useState } from 'react'
import styles from "../styles/modules/modal.module.scss"
import { MdOutlineClose } from 'react-icons/md';
import primary from "../styles/Modules/button.module.scss"
import { useDispatch } from 'react-redux';
import { addTodo, updateTodo } from '../Slices/TodoSlice';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';


const TodoModule = ({modalOpen,setModuleOpen,type,todo}) => {
    let [title,setTitle] = useState("")
    let dispatch = useDispatch()


    useEffect(() => {
    if (type === 'update' && todo) {
      setTitle(todo.title);
    } 
  }, [type]);


  let handleSubmit = (e) => {
  e.preventDefault();
  

  if (title === "") {
    toast.error("Please enter title");
    return;
  }

  if (type === "add") {
    //---------- addTodo-----------//
    dispatch(
      addTodo({
        id: uuidv4(),
        title,
        time: new Date().toLocaleString(),
        complete: false,
      })
      
    );
    
    toast.success("Task added successfully");
    setModuleOpen(false);
    setTitle("");
  } 
  else if (type === "update") {
    if (todo.title !== title) {
      dispatch(updateTodo({ ...todo, title }));
      toast.success("Task updated successfully");
    }
    else {
      toast.error("No changes made");
      return;
    }
    setModuleOpen(false);
  }
};


  return (
   <>
   {modalOpen && (
     <div className={styles.wrapper}>
    <div  className={styles.container}>
        <div className={styles.closeButton}
         onClick={()=> setModuleOpen(false)}
         onKeyDown={()=>  setModuleOpen(false)}
         tabIndex={0}
         role='button'
         >
            <MdOutlineClose />
        </div>
        <form className={styles.form} onSubmit={(e)=> handleSubmit(e)}>
            <h1 className={styles.formTitle}>{type=== "update"? "update": "add"} Task</h1>
            <label for="title">
                Title 
                <input type="text" id='title' value={title}  onChange={(e)=> setTitle(e.target.value)}/>
            </label>
            <div className={styles.buttonContainer}>
                <button type='submit' className={primary.primary}>
                    {type=== "update"? "update": "add"}
                     Task</button>
                <button  type='button' className={primary.secondary}  
                onClick={()=> setModuleOpen(false)}
                onKeyDown={()=> setModuleOpen(false)}
                >Cancel</button>
            </div>
        </form>
    </div>
    </div>
   )}
   </>
  )
}

export default TodoModule
