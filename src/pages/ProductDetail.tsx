import { useParams, useNavigate } from 'react-router-dom';

type ProductParams = {
  id: string;
};

export default function ProductDetail() {
  const { id } = useParams<ProductParams>();
  const navigate = useNavigate();

  return (
    <div>
      <h1>Детали товара</h1>
      <p>Вы открыли товар с ID: <strong>{id}</strong></p>
      <button onClick={() => navigate('/products')}>Назад к списку</button>
    </div>
  );
}