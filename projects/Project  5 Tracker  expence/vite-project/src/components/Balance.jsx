import React from 'react'

const Balance = ({expensees}) => {
  let totalBalance = expensees.reduce((total, expen) => total + Number(expen.amount), 0);

  return (
    <div>
      <h3 class="text-success"  style={{position: "absolute", top: "150px", left: "560px", paddingBottom: "50px"}}>Balance:
         ${totalBalance.toFixed(2)}</h3>
    </div>
  )
}

export default Balance
