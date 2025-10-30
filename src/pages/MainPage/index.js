import React from 'react'
import Row from '../../components/Row'
import Banner from '../../components/Banner'
import requests from '../../api/requests'

export default function MainPage() {
  return (
    <div>
        <Banner />
    
          <Row
            title= "NETFLIX ORIGINALS"
            id= "NO"
            fetchUrl={requests.fetchNetflixOriginals}
            isLargeRow
          />
          <Row title= "Trending Now" id= "TN" fetchUrl={requests.fetchTrending} />
          <Row title= "Top Rated" id= "TR" fetchUrl={requests.fetchTopRated} />
          <Row title= "Action Movie" id= "AM" fetchUrl={requests.fetchActionMovies} />
          <Row title= "Comedy Movie" id= "CM" fetchUrl={requests.fetchComedyMovies} />
          <Row title= "Horror Movie" id= "HM" fetchUrl={requests.fetchHorrorMovies} />
          <Row title= "Romance Movie" id= "RM" fetchUrl={requests.fetchRomanceMovies} />
    </div>
  )
}
