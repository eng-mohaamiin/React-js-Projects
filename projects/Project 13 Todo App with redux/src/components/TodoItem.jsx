import React, { useEffect, useState } from 'react'
import styles from "../styles/Modules/todoitem.module.scss"
import { getClasses } from '../utils/getClasses'
import { format } from 'date-fns';
import { MdDelete, MdEdit } from 'react-icons/md';
import { useSelector,useDispatch } from 'react-redux';
import { deleteTdo } from '../Slices/TodoSlice';
import toast from 'react-hot-toast';
import TodoModule from './TodoModule';
import CheckButton from './CheckButton';

// itemt  item usoo bandhig 



const TodoItem = ({todo}) => {
    let [updateModalOpen,setUpdateModalOpen] = useState(false)
    


    let dispatch = useDispatch()

    // delete todo list 
    let handleDelete = ()=>{
        dispatch(deleteTdo(todo.id))
        toast.success('Todo Deleted Sucessfully');
    }
 
    // update todolist 
    let handleUpadate = ()=>{
        setUpdateModalOpen(true)
        
    }

  return (
    <>
       
      <div className={styles.item}>
        <div className={styles.todoDetails}>
          <CheckButton  todo={todo} />
            <div className={styles.text}>
                <h1 style={{fontSize: "16px", marginBottom: "8px"}}
                 className={getClasses([styles.todoText,
                // add title line through
                todo.complete && styles['todoText--completed'],
              ])}
            >
              {todo.title}
            </h1>
            <p className={styles.time}>
                {format(new Date(todo.time), 'p, MM/dd/yyyy')}
            </p>
            </div>
        </div>
        <div className={styles.todoActions}>
            <div className={styles.icon} onClick={handleUpadate}><MdEdit /></div>
            <div className={styles.icon} onClick={handleDelete}><MdDelete /></div>
        </div>
      </div>

      {/* modalOpen iyo  setmodalopen lawadaas waxay soo bixinayaa  modal  */}
      <TodoModule
      todo={todo}
       type="update" modalOpen={updateModalOpen}
        setModuleOpen={setUpdateModalOpen} />
    </>
  )
}

export default TodoItem
