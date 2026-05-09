import { createSlice } from "@reduxjs/toolkit";


// initialState 
let initialState = {
    isOpen:  false,
   
}

// wuxuuu kuu hayaa initialState
 let modalSlice = createSlice({
    // magaca sliceska waa model 
    name : "modal",
    initialState,
    // reducer waa functionka dhici lahaa 
    reducers:{
        // state waxaa ku jiro initialState 
        handleModal: (state, action)=>{
            // state is open cagsigiisa ka dhig 
            state.isOpen = !state.isOpen
        }
    } 
})


// reducerka state iyo action ayuu kuu haya 
export default modalSlice.reducer


export let  { handleModal } = modalSlice.actions;











//  Marka la yiraahdo createSlice, waxaad sameynaysaa 3 shay oo muhiim ah:

// createSlice waa function ka socda Redux Toolkit (@reduxjs/toolkit) kaasoo kuu sahlaya:

// Inaad si sahlan u abuurto:

// initialState

// reducers

// actions