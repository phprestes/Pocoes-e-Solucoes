import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage({ setAuthData }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setAuthData(data.token, data.user);
        navigate('/admin');
      } else {
        setError(data.error || 'Erro ao realizar login.');
      }
    } catch (err) {
      setError('Erro de conexão com o servidor.');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card glass-panel">
        <h2>Acesso Administrativo</h2>
        <p className="login-subtitle">Identifique-se para gerenciar as poções da loja.</p>

        {error && <p className="login-error">{error}</p>}

        <form className="admin-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="login-user">Usuário</label>
            <input
              id="login-user"
              type="text"
              placeholder="Seu nome de usuário"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="login-pass">Senha</label>
            <input
              id="login-pass"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary btn-full" style={{ marginTop: '0.5rem' }}>
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
