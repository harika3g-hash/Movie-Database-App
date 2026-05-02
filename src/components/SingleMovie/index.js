import React, {useState, useEffect} from 'react'
import Loader from 'react-loader-spinner'
const SingleMovie = ({match}) => {
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    fetchMovieDetails(match.params.id)
  }, [match.params.id])

  const fetchMovieDetails = async movieId => {
    try {
      const API_KEY = 'f32b79895b21468afbdd6d5342cbf3da'
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&language=en-US`,
      )
      const data = await response.json()
      setMovie(data)
    } catch (error) {
      console.error('Error fetching movie details:', error)
    }
  }

  return (
    <div>
      {movie ? (
        <div>
          <h1>{movie.title}</h1>
          {/* Display other movie details */}
        </div>
      ) : (
        <div className="loader-container">
          <Loader type="TailSpin" color="#032541" />
        </div>
      )}
    </div>
  )
}

export default SingleMovie
