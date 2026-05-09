import React, { useState } from 'react'
import styles from "../styles/Modules/todoitem.module.scss"
import { useDispatch } from 'react-redux';
import { toggleComplete } from '../Slices/TodoSlice';
import "../styles/checkBox.css"

const CheckButton = ({todo}) => {
    const dispatch = useDispatch();

  const handleCheckBox = () => {
    dispatch(toggleComplete(todo.id));
  };

  return (
    <>
     



   <div >
      <input
        type="checkbox"
        id={`check-${todo.id}`}
        className="check-input"
        checked={todo.complete}
        onChange={handleCheckBox}
      />

      <label htmlFor={`check-${todo.id}`} className="checkbox">
        <svg viewBox="0 0 22 16" fill="none">
          <path d="M1 6.85L8.09677 14L21 1" stroke="#fff" strokeWidth="3" />
        </svg>
      </label>
    </div>
    </>
  )
}

export default CheckButton
