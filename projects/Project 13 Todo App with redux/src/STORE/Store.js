import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../Slices/TodoSlice"

export let Store =  configureStore({
    reducer: {
        todo: todoReducer,
    }
})