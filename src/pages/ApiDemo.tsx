import { useEffect } from 'react';
import { usePostStore } from '../store/usePostStore';

export default function ApiDemo() {
  const { state, fetchPosts, reset } = usePostStore();

  useEffect(() => {
    if (state.status === 'idle') {
      fetchPosts();
    }
  }, [state.status, fetchPosts]);

  if (state.status === 'loading') {
    return <h2>⏳ Загрузка данных...</h2>;
  }

  if (state.status === 'error') {
    return (
      <div>
        <h2 style={{ color: 'red' }}>❌ Ошибка!</h2>
        <p>{state.message}</p>
        <button onClick={fetchPosts}>Попробовать снова</button>
      </div>
    );
  }

  if (state.status === 'success') {
    return (
      <div>
        <h2 style={{ color: 'green' }}>✅ Данные успешно загружены</h2>
        <p>Всего постов: {state.data.length}</p>
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button onClick={fetchPosts}>Обновить</button>
          <button onClick={reset}>Сбросить</button>
        </div>

        <ul>
          {state.data.slice(0, 5).map((post) => (
            <li key={post.id} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #ccc' }}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div>
      <h2>Данные не загружены.</h2>
      <button onClick={fetchPosts}>Загрузить посты</button>
    </div>
  );
}