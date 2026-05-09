import React from 'react'
import style from "./competitor.module.scss"
import { MdOutlineHowToVote } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { handleModal } from '../../Features/Modal/ModalSlice';
import { setCurrentCompetitor } from '../../Features/Modal/Competitors/CompetitorsSlice';


const Competitor = ({competitor}) => {
      let imagehere = "https://images.unsplash.com/photo-1578499612597-6fd6c75c0ba4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG1zcyUyMHNvbWFsaWF8ZW58MHx8MHx8fDA%3D"

    const backgroundStyle = {
        width: "100%",
        background: `linear-gradient(0deg,#128b4871,rgba(0,0,0,0) 60%,rgba(0,0,0,0)),url(${competitor.Photo})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
    };
    let dispatch = useDispatch()

    // open modal 
    let voteNow = () =>{
      // setCurrentCompetitor wuxuu naga sugayaa payload in data loo baaso waana competitor 
      dispatch(setCurrentCompetitor(competitor))
      dispatch( handleModal())
    }
  return (
    <>
    <div className={style.competitor}  style={backgroundStyle}>
        <div className={style.info}>
            <span className={style.name}>{competitor.FirstName}</span>
            <span className={style.state}>{competitor.RepresentingState}</span>
            <span className={style.vote_count}>Total Votes: {competitor.NumberofVotes}</span>
        </div>
        <div className={style.vote} onClick={voteNow}>
				<MdOutlineHowToVote className={style.vote_icon} />
			</div>
    </div>
    </>
  )
}

export default Competitor
