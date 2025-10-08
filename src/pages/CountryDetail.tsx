import { useParams } from 'react-router-dom';

const CountryDetail = () => {
  const { name } = useParams();

  return (
    <div>
      <h2>Chi tiết quốc gia: {name}</h2>
      {/* Gọi API để lấy thông tin chi tiết nếu cần */}
    </div>
  );
};

export default CountryDetail;