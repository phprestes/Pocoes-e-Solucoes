import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import ClientPage from './pages/ClientPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  const setAuthData = (newToken, newUser) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

        {/* ── Navbar ── */}
        <nav className="navbar">
          <Link to="/" className="navbar-brand">
            🧪 Poções e Soluções
          </Link>
          <div className="navbar-links">
            <Link to="/">Loja</Link>
            {user?.isAdmin ? (
              <>
                <Link to="/admin">Administração</Link>
                <button className="nav-btn-logout" onClick={handleLogout}>Sair</button>
              </>
            ) : (
              <Link to="/login">Entrar</Link>
            )}
          </div>
        </nav>

        {/* ── Main ── */}
        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<ClientPage />} />
            <Route path="/login" element={<LoginPage setAuthData={setAuthData} />} />
            <Route
              path="/admin"
              element={
                token && user?.isAdmin
                  ? <AdminPage token={token} />
                  : <Navigate to="/login" replace />
              }
            />
          </Routes>
        </main>

        {/* ── Footer ── */}
        <footer className="site-footer">
          <p>© 1867 – {new Date().getFullYear()} Poções e Soluções</p>
          <p>Beco da Última Saída, nº 13 · annabelle@pocoesesolucoes.com</p>
        </footer>

      </div>
    </Router>
  );
}

export default App;
