import { useEffect, useState } from 'react';
import axios from 'axios';

interface Rates {
  [currency: string]: number;
}

const CurrencyConverter = () => {
  const [base, setBase] = useState('USD');
  const [rates, setRates] = useState<Rates>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    axios
      .get(`https://open.er-api.com/v6/latest/${base}`)
      .then((res) => setRates(res.data.rates))
      .catch(() => setError('Không thể tải dữ liệu tỷ giá'))
      .finally(() => setLoading(false));
  }, [base]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Quy đổi tiền tệ</h2>
      <select
        value={base}
        onChange={(e) => setBase(e.target.value)}
        style={{ marginBottom: '10px', padding: '5px' }}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="VND">VND</option>
        <option value="JPY">JPY</option>
      </select>

      {loading && <p>Đang tải dữ liệu...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <ul>
          {Object.entries(rates).map(([currency, rate]) => (
            <li key={currency}>
              {currency}: {rate}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CurrencyConverter;