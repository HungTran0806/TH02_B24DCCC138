import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CountryLookup from './components/CountryLookup/CountryLookup';
import CurrencyConverter from './components/CurrencyConverter/CurrencyConverter';
import MovieSearch from './components/MovieSearch/MovieSearch';
import CountryDetail from './pages/CountryDetail';
import MovieDetail from './pages/MovieDetail';

function App() {
  return (
    <BrowserRouter>
      <nav style={{ marginBottom: '20px' }}>
        <a href="/">Quốc gia</a> |{' '}
        <a href="/currency">Tiền tệ</a> |{' '}
        <a href="/movies">Phim</a>
      </nav>
      <Routes>
        <Route path="/" element={<CountryLookup />} />
        <Route path="/currency" element={<CurrencyConverter />} />
        <Route path="/movies" element={<MovieSearch />} />
        <Route path="/country/:name" element={<CountryDetail />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;