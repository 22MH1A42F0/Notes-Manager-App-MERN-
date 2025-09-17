import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="container">
      <nav className="nav">
        <Link to="/">Home</Link>
        <div>
          <Link to="/dashboard">Dashboard</Link>
          <button onClick={logout} className="btn-logout">Logout</button>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<div className="home">Welcome to Notes Manager. <Link to="/register">Register</Link> or <Link to="/login">Login</Link></div>} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;
