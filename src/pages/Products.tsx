import { Link } from 'react-router-dom';

export default function Products() {
  const products = [
    { id: 1, name: 'Ноутбук' },
    { id: 2, name: 'Смартфон' },
    { id: 3, name: 'Наушники' }
  ];

  return (
    <div>
      <h1>Список товаров</h1>
      <ul>
        {products.map(product => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>{product.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}