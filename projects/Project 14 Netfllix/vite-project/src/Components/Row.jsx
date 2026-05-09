import React, { useEffect, useRef, useState } from 'react'
import requests from '../request copy'
import axios from "axios"
import { GoChevronLeft } from "react-icons/go";
import { GoChevronRight } from "react-icons/go";
import BASE_IMAGE_URL from '../constants';
import { useRecoilState } from 'recoil';
import { modalState, moveieState } from '../Atom/Atom';
import { useNavigate } from 'react-router-dom';




const Row = ({title,url}) => {
    let navigate = useNavigate()
    // pagekaan waxa weeye in lagu soo bandhigo scroll  images 
       let [moveies,setMovies] = useState([])
       let [trending,setTrending] = useState([])
       let [isScroll,setIsScroll] = useState(false)
        let [showModal,setShowModal] = useRecoilState(modalState)
        let [movies,setMovie] = useRecoilState(moveieState)
       let rowRef  = useRef(null)
    
    
    useEffect(()=>{
        
        // async Promise ayuu soo celinayaa ma ogaan karno timeka uu qadanayo 
        let fetchMovie = async ()=>{
    
            let {data} = await axios.get(url)
            // wuxuu kuu hayaa filim walbo 
            setMovies(data.results)  
    
        }
        fetchMovie()
    
    },[])

    // handleSroll 
    
    let handleScroll = (direction)=>{
        setIsScroll(true)
        if (rowRef.current) {
            // rowRef wuxuu kuu hayaa rowga oo idil xogtiisa ayuu kuu hayaa 
            // clientWidth cabirkiisa waa imisa linekaas
            // scrollLeft meeqa u jirnaa  
			const { clientWidth, scrollLeft } = rowRef.current;
			const scrollTo =direction === "left"
                    // scrollLeft waxaa ka jartaa clientWidth oo inta hadda kuu muuqata 
                    ? scrollLeft - clientWidth
					: scrollLeft + clientWidth;
                    // scrollTo waxaa u warejisaa cabirkeeda 
			rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
		}
    }





  return (
    <>
      <div className='h-40 '>
        <h2 className="text-lg font-semibold ">{title}</h2>
        <div className="group relative md:-ml-2 overflow-x-hidden">
            <GoChevronLeft
            onClick={()=> handleScroll("left")}
            className=' absolute top-0 bottom-0 left-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover:opacity-100
            
            -translate-x-10
            transform
            transition-all
            duration-300
            group-hover:translate-x-0
            '
            />
            <div
            ref={rowRef}
             className="flex items-center space-x-0.5 overflow-x-scroll scrollbar-hide md:space-x-2.5 md:p-2">
                {moveies &&
                moveies.map((moveie,index)=>(
                    <div key={index} className='relative h-28 min-w-[180px] cursor-pointer md:h-36 md:min-w-[260px] md:hover:scale-105 ' >
                        <img  
                            className="cursor-pointer rounded-sm object-cover transition duration-700 md:rounded"
                        src={
                            BASE_IMAGE_URL + moveie.backdrop_path ||moveie.poster_path
                        } alt="" 
                        
                         onClick={()=> {
                            
                        // waa modal statee false ayuu ahaa true ka dhig modal soo bandhig 
                        setShowModal(true)
                        setMovie({ ...moveie, media_type: "movie" }); 
                         {/* replace(/\s+/g, '-')} waxaa laga wadaa movie.title 
                            wax walbo flimka magaciisa u dhaxeeya space space ka saar
                            waxaa ku badashaa minus ama hyven tusaale ahaan
                            movie.titlte haduu yahay kal hoo na hoo   marka waxaa loo badalayaa sidaan 
                            kal-hoo-na-hoo
                 */}
                        navigate(`/browse/${moveie.title?.replace(/\s+/g, "-")?.toLowerCase()}`);

                        console.log("this is movies",moveie)
                }}

                        />
                    </div>
                )) 
                }
            </div>
            <GoChevronRight
            onClick={()=> handleScroll("right")}
            className='absolute top-0 bottom-0 right-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover:opacity-100
            translate-x-10
            transform
            transition-all
            duration-300
            group-hover:translate-x-0
            '
            />


        </div>
      </div>
    </>
  )
}

export default Row
