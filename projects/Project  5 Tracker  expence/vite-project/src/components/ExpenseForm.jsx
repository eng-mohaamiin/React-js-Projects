import React from 'react'
import { useState } from 'react'
import { v4 as uuidv4 } from "uuid";

const ExpenseForm = ({addExpense}) => {

    let [expense, setExpense] = useState({
    description: "",
    amount: "",
  });
  let [expenses, setExpenses] =  useState("")



    // submit form
  let handleSubmit = (e) => {
    e.preventDefault();
    if(expense.description && expense.amount){
 addExpense({ ...expense, id: uuidv4() });
      setExpense({ description: "", amount: "" });
    }
    else{
        alert("All field must not empty")
    }
    
  }



  // function getData
  let getData = (e) => {
    let { name, value } = e.target;
    // console.log(name, value)
        // qiimaha inputska ku wareeji 
    setExpense({ ...expense, [name]: value });
  }












  return (
    <div>
      <div class="container bg-white " style={{width: "600px", margin: "auto",}}>
        <div class="row mt-5 pt-5 text-center">
            <h2 className='mb-5'>Expense Tracked</h2>
            
            {/* <h4>Balance 50.00</h4> */}
            <div class="col-12   ps-4 pe-4">
                <form  onSubmit={handleSubmit} >
                    <div class="col mb-3 mt-4">
                    <input class="" onChange={getData} type="text" name="description"  class="form-control  mb-3 " placeholder='Expense'  value={expense.description}/>
                    <input onChange={getData} type="number" name="amount"  class="form-control  mb-3 " placeholder='Amount'  value={expense.amount} />
                    {/* <input type="date" class="form-control  mb-3 " placeholder='Date' /> */}
                    <button className='btn btn-success w-100  mb-3'>Add</button>
                    {/* <button className='btn btn-danger w-100'>Delete</button> */}
                    </div>
                    <h6>Expense List</h6>
                </form>
            </div>
        </div>
      </div>


      
    </div>
  )
}

export default ExpenseForm
