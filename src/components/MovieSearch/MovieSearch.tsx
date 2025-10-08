import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Movie {
  Title: string;
  Year: string;
  Poster: string;
  imdbID: string;
}

const MovieSearch = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchMovies = () => {
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&s=${query}`)
      .then((res) => {
        if (res.data.Response === 'True') {
          setMovies(res.data.Search);
        } else {
          setMovies([]);
          setError('Không tìm thấy phim nào.');
        }
      })
      .catch(() => setError('Lỗi khi gọi API phim.'))
      .finally(() => setLoading(false));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Tìm kiếm phim</h2>
      <input
        type="text"
        placeholder="Nhập tên phim..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ marginRight: '10px', padding: '5px', width: '300px' }}
      />
      <button onClick={searchMovies} style={{ padding: '5px 10px' }}>
        Tìm
      </button>

      {loading && <p>Đang tải dữ liệu...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && movies.length > 0 && (
        <ul style={{ marginTop: '20px' }}>
          {movies.map((movie) => (
            <li key={movie.imdbID} style={{ marginBottom: '15px' }}>
              <img src={movie.Poster} alt="poster" width={80} />
              <Link to={`/movie/${movie.imdbID}`}>{movie.Title}</Link>
              <p>Năm phát hành: {movie.Year}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MovieSearch;