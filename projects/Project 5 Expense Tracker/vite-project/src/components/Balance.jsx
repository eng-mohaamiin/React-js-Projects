import React from 'react'

const Balance = ({expensees}) => {
  let  totalBalance = expensees.reduce((total, expen)=> total + Number(expen.amount) , 0)
  console.log(totalBalance)
  return (
    <div>
      <h2>Balance:{totalBalance}</h2>
    </div>
  )
}

export default Balance
