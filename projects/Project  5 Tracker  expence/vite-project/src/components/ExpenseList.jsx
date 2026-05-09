import React from 'react'
import ExpenseItem from './ExpenseItem'

const ExpenseList = ({expensees,deleteExpense}) => {
  return (
    <div>
      <ul>
        {/* {expensees.map((expens)=>{
             <ExpenseItem expens={expens} />
        })} */}
{expensees.map((expense) => (
  <ExpenseItem key={expense.id} expense={expense} deleteExpense={deleteExpense} />
))}

      </ul>
    </div>
  )
}

export default ExpenseList
