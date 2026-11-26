import { Routes, Route, Link, NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

// Проверка авторизации (сохраняем в localStorage для теста)
const isAuthenticated = () => localStorage.getItem('auth') === 'true';

// Компонент-обертка для защищенного маршрута
const PrivateRoute = ({ children }: { children: ReactNode }) => {
  if (!isAuthenticated()) {
    // Если не авторизован, редирект на /login и передаем откуда пришли
    return <Link to="/login" state={{ from: window.location.pathname }} replace />;
  }
  return <>{children}</>;
};

function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      {/* Навигация через NavLink */}
      <nav style={{ display: 'flex', gap: '15px', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        <NavLink to="/" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue' })}>Главная</NavLink>
        <NavLink to="/products" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue' })}>Товары</NavLink>
        <NavLink to="/profile" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue' })}>Личный кабинет</NavLink>
        <NavLink to="/login" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue' })}>Вход</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        {/* Динамический маршрут */}
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        
        {/* Защищенный маршрут */}
        <Route 
          path="/profile" 
          element={
            <PrivateRoute>
              <div>
                <h2>Личный кабинет</h2>
                <p>Вы авторизованы и видите эту страницу.</p>
                <button onClick={() => { localStorage.removeItem('auth'); window.location.href='/'; }}>Выйти</button>
              </div>
            </PrivateRoute>
          } 
        />
        
        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;