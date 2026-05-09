import React, { useEffect } from 'react'
import Header from '../Components/Browse/Header'
import Banner from '../Components/Browse/Banner'
import Row from '../Components/Row'
import requests from '../request copy'
import MovieModal from '../MovieModal'
import { useParams, useNavigate } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import { moveieState, modalState } from '../Atom/Atom';



const Browse = () => {


  return (
   <>
    <div className="relative h-screen lg:h-[140vh]">
      <Header />
      <div className="relative pl-4 lg:pl-10 space-y-24">
      <Banner />
      <Row title="Tranding Now" url={requests.fetchTrending} />
      <Row title="Actions Movies" url={requests.fetchActionMovies} />
      <Row title="Top Rated" url={requests.fetchTopRated} />
      <Row title="Romance Moviews" url={requests.fetchRomanceMovies} />
      <Row title="Horror Movies" url={requests.fetchHorrorMovies} />
      <Row title="Documantaries" url={requests.fetchDocumantaries} />
      <Row title="Comedy Movies" url={requests.fetchComedyMovies} />
      {/* modalka soo bandhiga  */}
      <MovieModal />
      </div>
    </div>

   </>
  )
}

export default Browse
