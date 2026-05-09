import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const ExpenseForm = ({ addExpense }) => {
  let [expense, setExpense] = useState({
    description: "",
    amount: "",
  });


  
  // submit form
  let handleSubmit = (e) => {
    e.preventDefault();
    if (expense.description && expense.amount > 0) {
        // data waxaa haaya addExpense 
        // formka marka submit la dhaho addExpenses wac oo
      addExpense({ ...expense, id: uuidv4() });
      setExpense({ description: "", amount: "" });
    }
  };



  // function getData
  let getData = (e) => {
    let { name, value } = e.target;
    // qiimaha inputska ku wareeji 
    setExpense({ ...expense, [name]: value });
    // console.log(expense)
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <div>
          <input
            onChange={getData}
            type="text"
            name="description"
            placeholder="Description"
            value={expense.description}
          />
        </div>
        <div>
          <input
            onChange={getData}
            type="number"
            name="amount"
            placeholder="amount"
            value={expense.amount}
          />
        </div>
        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
};

export default ExpenseForm;
