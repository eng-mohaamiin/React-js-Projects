import React from 'react'
import { FaTrash } from 'react-icons/fa'; 
const ExpenseItem = ({expense,deleteExpense}) => {
  return (
    <div>
      <li>
        <span>{expense.description}</span>
        <span>
            {expense.amount}
           <button> <FaTrash onClick={()=>deleteExpense(expense.id) } /></button>
        </span>
      </li>
    </div>
  )
}

export default ExpenseItem
