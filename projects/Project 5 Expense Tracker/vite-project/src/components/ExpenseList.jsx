import React from 'react'
import ExpenseItem from './ExpenseItem'

const ExpenseList = ({expensees,deleteExpense}) => {
  return (
    <div>
      <div>
        <h3>Expense List</h3>
        <ul>
            {expensees?.map((expense,index)=>(
                <ExpenseItem key={index}  expense={expense} deleteExpense={deleteExpense}/>
                // console.log(expense)
            ))}
            
        </ul>
      </div>
    </div>
  )
}

export default ExpenseList
