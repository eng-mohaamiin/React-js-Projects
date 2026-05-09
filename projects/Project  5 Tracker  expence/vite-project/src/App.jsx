import React from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import Balance from './components/Balance'
import { useState } from 'react'
import { v4 as uuidv4 } from "uuid";
import { useEffect } from 'react'

const App = () => {
    let  [expensees, setExpenses] = useState(()=>{
  const storedExpenses = localStorage.getItem("expenses");
  return storedExpenses ? JSON.parse(storedExpenses) : [];
    })



      let addExpense = (expensees)=>{
    // console.log(expensees)
    // setExpenses((prev)=> [...prev, expensees])
    setExpenses((prev)=> [...prev, expensees])
    // console.log(expensees)
  }




 
useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expensees));
}, [expensees]);




// delete 
 let deleteExpense = (id)=>{
     const updatedExpenses = expensees.filter((exp) => exp.id !== id);
     setExpenses(updatedExpenses)
  }





  return (
    <div>
      <ExpenseForm addExpense={addExpense}/>
      <ExpenseList  expensees={expensees} deleteExpense={deleteExpense}/>
      <Balance  expensees={expensees}/>
    </div>
  )
}

export default App
