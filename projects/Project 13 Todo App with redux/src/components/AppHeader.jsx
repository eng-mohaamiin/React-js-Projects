import React, { useState } from 'react'
import Button from './Button'
import TodoModule from './TodoModule'

const AppHeader = () => {
  let [modalOpen,setModuleOpen] = useState(false)
  return (
    <>
      <Button  modalOpen={modalOpen}  setModuleOpen={setModuleOpen} />
      <TodoModule type="add" modalOpen={modalOpen}  setModuleOpen={setModuleOpen} />
    </>
  )
}

export default AppHeader
