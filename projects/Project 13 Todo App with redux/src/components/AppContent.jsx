import React from 'react'
import { useSelector } from 'react-redux'
import TodoItem from './TodoItem';
import styles from "../styles/Modules/app.module.scss"

const AppContent = () => {
    let todoList = useSelector((state)=> state.todo.todoList)
 
    
      const sortedTodoList = [...todoList];
      // Haddii natiijadu ay noqoto togan (+): b ayaa hore loo dhigayaa (b waa kii dambeeyay)
      // Haddii natiijadu ay noqoto taban (-): a ayaa hore loo dhigayaa (a waa kii dambeeyay)
      sortedTodoList.sort((a, b) => new Date(b.time) - new Date(a.time));


  return (
    <div  className={styles.content__wrapper}>
     {
        sortedTodoList && sortedTodoList.length >0? (
          sortedTodoList.map((todo)=> <TodoItem todo={todo} key={todo.id} />)
        )
        :(<p style={{fontSize: "20px"}} className={styles.emptyText}>not todo </p>) 
     }
    </div>
  )
}

export default AppContent
