import React, { useEffect, useState } from 'react'
import Balance from './components/Balance'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'

const App = () => {
  // xogta listiga ayuu noo hayaa 
  let  [expensees, setExpenses] = useState(()=>{
     const storedExpenses = localStorage.getItem("expenses");
  return storedExpenses ? JSON.parse(storedExpenses) : [];
  })


 
useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expensees));
}, [expensees]);


  let addExpense = (expensees)=>{
    // console.log(expensees)
    setExpenses((prev)=> [...prev, expensees])
  }

  // delete localStorage 

  let deleteExpense = (id)=>{
     const updatedExpenses = expensees.filter((exp) => exp.id !== id);
     setExpenses(updatedExpenses)
  }






  return (
    <div className='container-expense'>
      <div>
        <h1>Expense Tracker</h1>
        <Balance expensees={expensees} />
        <ExpenseForm addExpense={addExpense} />
        <ExpenseList expensees={expensees} deleteExpense={deleteExpense} />
      </div>
    </div>
  )
}

export default App
