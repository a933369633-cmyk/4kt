import { Routes, Route, Link, NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import ApiDemo from './pages/ApiDemo';

const isAuthenticated = () => localStorage.getItem('auth') === 'true';

const PrivateRoute = ({ children }: { children: ReactNode }) => {
  if (!isAuthenticated()) {
    return <Link to="/login" state={{ from: window.location.pathname }} replace />;
  }
  return <>{children}</>;
};

function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <nav style={{ display: 'flex', gap: '15px', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        <NavLink to="/" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue' })}>Главная</NavLink>
        <NavLink to="/products" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue' })}>Товары</NavLink>
        <NavLink to="/api-demo" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue' })}>API & Zustand</NavLink>
        <NavLink to="/profile" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue' })}>Личный кабинет</NavLink>
        <NavLink to="/login" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue' })}>Вход</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/api-demo" element={<ApiDemo />} />
        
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
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;