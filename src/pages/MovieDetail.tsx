import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&i=${id}&plot=full`)
      .then((res) => setMovie(res.data));
  }, [id]);

  if (!movie) return <p>Đang tải...</p>;

  return (
    <div>
      <h2>{movie.Title}</h2>
      <img src={movie.Poster} alt="poster" />
      <p>{movie.Plot}</p>
      <p>Diễn viên: {movie.Actors}</p>
      <p>Thể loại: {movie.Genre}</p>
      <p>IMDB: {movie.imdbRating}</p>
    </div>
  );
};

export default MovieDetail;