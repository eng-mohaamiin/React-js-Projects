import requests from '../../request copy'
import axios from "axios"
import BASE_IMAGE_URL from "../../constants"
import { FaPlay } from "react-icons/fa";
import { MdInfo } from "react-icons/md";
import { useRecoilState } from 'recoil';
import { modalState, moveieState } from '../../Atom/Atom';
import { useEffect, useState } from 'react';


// pagekaan waa hero sections oo ah marka pageka refresha la dhaho sawirada is badalayaan weeye
const Banner = () => {
    // trending data dhan ayuu kuu hayaa 
    let [trending,setTrending] = useState([])
    let [movies,setMovies] = useRecoilState(moveieState)
    let [showModal,setShowModal] = useRecoilState(modalState)
    // console.log("this is trending",trending)


useEffect(()=>{
    
    // async Promise ayuu soo celinayaa ma ogaan karno timeka uu qadanayo 
    let fetchNetflixOriginals = async ()=>{

        let {data} = await axios.get(requests.fetchNetflixOriginals)
        console.log(data)
        setTrending(
            data.results[Math.floor(Math.random()* data.results.length)]
        )  

    }
    fetchNetflixOriginals()

},[])

  return (
    <>
      <div   className="flex flex-col space-y-2 py-16 md:space-y-4 lg:h-[65vh] lg:justify-end lg:pb-12">
        {/* image  */}
        <div  className="absolute top-0 left-0 -z-10 h-[95vh]   ">
            <img
            className="h-screen w-screen object-cover"
            src={`${BASE_IMAGE_URL + trending.backdrop_path ||trending.poster_path}`} alt=""/>
        </div>
        {/* information  */}
       <div className='lg:px-12 '>
         <h1  className="text-2xl font-bold pb-5 md:text-4xl lg:text-7xl">
            {trending.title || trending.name || trending.original_name}
        </h1>
        <p className="max-w-xs text-sm md:max-w-lg md:text-lg lg:max-w-2xl lg:text-2xl mb-4">
            {trending.overview}
        </p>
        <div className="flex items-center space-x-2">
				<button
                onClick={()=> {
                        // waa modal statee false ayuu ahaa true ka dhig modal soo bandhig 
                        setShowModal(true)
                        // setMovies waa stateka flimyada waa null wuxuuna lagu daraay 
                        // all trending trending wuxuu kuu hayaa flimyada 
                        setMovies({...trending,
                        media_type: "tv" // ama "movie"
                })

                }}
				className="flex items-center rounded bg-white px-5 py-1 text-black transition hover:bg-gray-200 md:px-7 md:py-2 md:text-lg"
				>
                <FaPlay className="mx-2 h-6 w-6 md:h-8 md:w-8" />
					Play
				</button>
				<button
				className="flex items-center rounded bg-[#5a7272] px-5 py-1 hover:bg-[#718a8a] md:px-7 md:py-2 md:text-lg"
				>
                    <MdInfo className="mx-2  h-6 w-6 md:h-8 md:w-8" />

                     More Info
				</button>
			</div>
       </div>
      </div>
    </>
  )
}

export default Banner
