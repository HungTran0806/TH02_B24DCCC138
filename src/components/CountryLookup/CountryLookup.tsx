import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Country {
  name: { common: string };
  flags: { png: string };
  population: number;
  region: string;
}

const CountryLookup = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios
      .get('https://restcountries.com/v3.1/all?fields=name,flags,population,region')
      .then((res) => setCountries(res.data))
      .catch(() => setError('Không thể tải dữ liệu quốc gia'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = countries.filter((c) =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Tra cứu Quốc gia</h2>
      <input
        type="text"
        placeholder="Tìm theo tên quốc gia..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: '10px', padding: '5px', width: '300px' }}
      />
      {filtered.length === 0 ? (
        <p>Không tìm thấy quốc gia nào.</p>
      ) : (
        <ul>
          {filtered.map((country) => (
            <li key={`${country.name.common}-${country.region}`} style={{ marginBottom: '10px' }}>
              <img src={country.flags.png} alt="flag" width={50} />
              <Link to={`/country/${country.name.common}`}>{country.name.common}</Link>
              <p>Dân số: {country.population.toLocaleString()}</p>
              <p>Khu vực: {country.region}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CountryLookup;