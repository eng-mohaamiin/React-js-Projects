import { createSlice } from "@reduxjs/toolkit";
import competitors from "../../../assets/competitors.json"

let initialState = {
    // hadii localStorage ay xog ay taalo ii soo hel hadkii kale xogta sideed ku soo celi 
    competitors : JSON.parse(window.localStorage.getItem('competitors')) || competitors,
    // qofka markaas clickta lasoo siiyay 
    currentCompetitor: null,
    voteCount: 0
}

let CompetitorsSlice = createSlice({
    name: "competitor",
    initialState, 
    reducers: {
        setCurrentCompetitor : (state, action)=>{
            // state wuxuu kuu hayaa data intialState 
            // action.payload waa waxa  uu userka soo baasay
            state.currentCompetitor = action.payload
        },
        increaseVote: (state,action)=>{
            state.voteCount = state.voteCount+1
        },
        decreaseVote: (state,action)=>{
            state.voteCount = state.voteCount-1
        },
        // waxaa loo bahanyahay state ama data hadda maxaa ku jiro 
        // iyo action qofka loo kordhinooyo data 
        addVoteCompetitor: (state,action)=>{
            // waxaa soo heshaa qofka markaas la marooyo idgiisa haduu la mid yahay
            //  idga la soo baasay isoo qawo indexkiisa
            let compIndex = state.competitors.findIndex(comp => comp.Id === action.payload)
            // qofka lasoo helay NumberofVotes wuxuu la mid yahay 
            state.competitors[compIndex].NumberofVotes = 
            Number(state.competitors[compIndex].NumberofVotes) + Number(state.voteCount)
            // localStorage setItem 
            window.localStorage.setItem('competitors', JSON.stringify(state.competitors));

        },
        resetState: (state)=>{
            state.currentCompetitor = null;
            state.voteCount  =  0
            
        }
    }
})



export default CompetitorsSlice.reducer

export let {setCurrentCompetitor,increaseVote, decreaseVote, voteCount,addVoteCompetitor,resetState} = CompetitorsSlice.actions