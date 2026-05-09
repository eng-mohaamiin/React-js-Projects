import React from 'react'
import style from "./competitors.module.scss"
// import competitors from "../../assets/competitors.json"
import Competitor from '../Competitor/Competitor'
import { useSelector } from 'react-redux'

const Competitors = () => {
  // waxaa  lag keenay competitorsslice laga soo exportgareeyay 
  let  {competitors} = useSelector((store)=> store.competitor)
  return (
    <>
    <div className={style.competitors_container}>
        <div className={style.competitors_header}>
            <span>MssSomalia</span>
            <p>Built with React.js — the template is a well-structured, thoughtfully
				componentized Next.js project, giving you a codebase that’s productive
				and enjoyable to work in.</p>
        </div>
        <div className={style.competitors}>
            {
                competitors.map((competitor,index)=>(
                    <Competitor key={index}  competitor={competitor} />
                ))
            }
        </div>
    </div>
    </>
  )
}

export default Competitors
