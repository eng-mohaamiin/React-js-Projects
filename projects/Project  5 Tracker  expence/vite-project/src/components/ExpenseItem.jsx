import React from 'react'

const ExpenseItem = ({ expense, deleteExpense }) => {
  return (
    <div>

    <li style={{textAlign:"center", listStyle: "none",backgroundColor: "white", width: "600px",margin: "auto"
    ,textAlign: "center",
    display:  "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    padding: "10px",
    marginLeft: "308px",
    paddingBottom: "20px"
        
        
         }}>
        {expense.description} <span>{expense.amount} </span> 
        <i onClick={()=>deleteExpense(expense.id) } class="fa fa-trash"></i>
    </li>


 {/* <div class="container w-50">
        <table class="table table-bordered table-striped table-hover">
            <tbody class="table-success">
            <tr>
  <td class="w-25">Column 1</td>
  <td class="w-25">Column 2</td>
</tr>

            </tbody>
        </table>
    </div> */}
    </div>
    
  );
};


export default ExpenseItem
