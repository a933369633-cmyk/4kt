import { useNavigate, useLocation } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Получаем путь, откуда пришли. Если пусто, то на главную.
  const from = (location.state as { from: string })?.from || '/';

  const handleLogin = () => {
    localStorage.setItem('auth', 'true');
    // Возвращаем пользователя туда, куда он хотел попасть
    navigate(from, { replace: true });
  };

  return (
    <div>
      <h1>Страница входа</h1>
      <p>Нажмите кнопку, чтобы авторизоваться.</p>
      <button onClick={handleLogin}>Войти</button>
    </div>
  );
}