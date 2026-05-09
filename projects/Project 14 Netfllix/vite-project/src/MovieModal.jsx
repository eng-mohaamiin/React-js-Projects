import React, { useEffect, useState } from "react";
import { modalState, moveieState } from "./Atom/Atom";
import { useRecoilState } from "recoil";
import { Modal, Box } from "@mui/material";
import ReactPlayer from "react-player";
import { FaPause, FaPlay, FaPlus } from "react-icons/fa6";
import { IoVolumeMedium } from "react-icons/io5";
import { IoMdThumbsUp } from "react-icons/io";
import { IoIosVolumeOff } from "react-icons/io";
import axios from "axios"
import { useNavigate } from "react-router-dom";


const MovieModal = () => {
  let [showModal, setShowModal] = useRecoilState(modalState);
  // moveieState wuxuu kuu hayaa data filimka 
  let [movie,setMovie] = useRecoilState(moveieState)
  // play or pause 
  let [isPlay,setIsPlay] = useState(false)
  let [muted,setIsMuted] = useState(false)
  let [genres,setGenress] = useState([])
  let [key, setKey] = useState("")
  const navigate = useNavigate(); 
  // close modal 
  let handleClose = () => {
    setShowModal(false);
    // movie dib ugu celi asalkiisa oo ah null sawabtoo ah 
    // si markale loo soo bandhig movie cusub 
    setMovie(null)
    // marka modalka la  xiro waxaa adaa  urlka lagu magacaawo browse
    navigate("/browse"); 

    
  };


  useEffect(()=>{

    let fetTrail = async ()=>{
      const { data } = await axios.get(
				`https://api.themoviedb.org/3/${
					movie?.media_type === "tv" ? "tv" : "movie"
				}/${movie?.id}?api_key=${
					import.meta.env.VITE_API_KEY
				}&language=en-US&append_to_response=videos`
			);
			
      console.log(data)
      setGenress(data?.genres)
      // setkey wuxuu kuu hayaya flimka vedioyashiisa 
      // setKey(data?.vedios.results[0].key)
      setKey(data?.videos.results[0].key);
          const trailer = data?.videos?.results.find(
              (vid) => vid.type === "Trailer" && vid.site === "YouTube"
    );

    setKey(trailer?.key );


    }
    fetTrail()



  },[movie])



  return (
    <Modal
      className="fixed !top-7 left-0 right-0 z-50 mx-auto w-full max-w-5xl overflow-y-scroll
			rounded-md scrollbar-hide"
      open={showModal}
      onClose={handleClose}
    >
      <Box>
        <div className="relative pt-[56.24%]">
          <ReactPlayer
            width="100%"
            height="100%"
            style={{ position: "absolute", top: 0, left: 0 }}
            src={`https://www.youtube.com/watch?v=${key}`}
            // markii isplay true tahay lee vedioga ha daarmo 
            playing={isPlay}
            muted={muted}
            
          />

          {/* container volume and play   */}
          <div className="absolute bottom-10 flex w-full items-center justify-between px-10">
            {/* start play  */}
            <div  className="flex space-x-2">
              <button className="flex items-center gap-x-2 rounded bg-white px-8 text-xl font-bold text-black transition hover:bg-[#e6e6e6]">
                
                {/* check isplay true or false  */}
                {isPlay? (
                  <FaPause onClick={()=> setIsPlay(false)} className="w-7 h-7 " />  
                ) :<FaPlay onClick={()=> setIsPlay(true)} className="w-7 h-7 " />  
                }
              </button>
              <button className="modal-btn">
                <FaPlus className="w-7 h-7 " />
              </button>
              <button>
                <IoMdThumbsUp className="w-9 h-9"  />
              </button>
              
            </div>

            {/*  start volume  */}
            <div>
              {
                muted? (
                  <IoIosVolumeOff onClick={()=> setIsMuted(false)}  className="w-10 h-10" />
                  
                ):
                (
                  <IoVolumeMedium onClick={()=> setIsMuted(true)} className="w-10 h-10" />
                )
              }
              
              
            </div>

            {/* end  */}
          </div>
        </div>
        {/* information flims  */}
        <div  className=" rounded-b-md bg-[#181818] px-10 py-8">
          <div className="space-y-6 text-lg">
            <div  className="flex items-center space-x-2">
              <p className="font-semibold text-green-400">
								{movie?.vote_average * 10} % Match
							</p>
							<p className="font-light">
                {/* display release_date  */}
								{movie?.release_date || movie?.first_air_date}
							</p>
              <div className="flex h-4 items-center justify-center rounded  border border-white/40 px-2 text-xs">
								HD
							</div>
            </div>
            <div>
              <p className="w-5/6">{movie?.overview}</p>
              <div>
                <span>Geners: </span>
                {/* display genere micnaha flimka haduu yahay action romance etc  */}
                {/* {movie && movie.generes.map((genere)=> genere.name.join(", "))} */}
                {genres.map((genre) => genre.name).join(", ")}
              </div>
              <div>
                <span className="text-gray-400">Original_Language: </span>
                {movie?.original_language}
              </div>
              <div>
                <span className="text-gray-400">Total Voit: </span>
                {movie?.vote_count}
              </div>
            </div>
          </div>
        </div>
      </Box>
    </Modal>
  );
};

export default MovieModal;
