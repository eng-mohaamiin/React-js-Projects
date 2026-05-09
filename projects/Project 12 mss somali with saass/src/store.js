import { configureStore } from '@reduxjs/toolkit';
// modalReducerka wuxuu kuu hayaa modalslice oo ah modal iyo intialState 
import modalReucer  from "./Features/Modal/ModalSlice"
import competitorReducer from "./Features/Modal/Competitors/CompetitorsSlice"


// store ku wrapgaree applicaionkaaga 
export let store = configureStore({
    reducer: {
        modal:  modalReucer,
        competitor: competitorReducer
    }
})



