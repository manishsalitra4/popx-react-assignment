import React, { useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles.css'


export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const canSubmit = useMemo(() => email.trim().length > 3 && password.trim().length > 3, [email, password]);

  function onSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    localStorage.setItem('auth', JSON.stringify({ signedIn: true, email: email || user.email || 'john@doe.com' }));
    nav('/settings');
  }

  return (
    <div className="app-login">
      <form onSubmit={onSubmit} className="login-page">
        <div className="title-block">
          <h1>Signin to your<br />PopX account</h1>
        </div>

        <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <label className="label" htmlFor="email">Email Address</label>
        <input
          id="email"
          className="input"
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <label className="label" htmlFor="password">Password</label>
        <input
          id="password"
          className="input"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
          <span>Login</span>
        </button>

        <p className="muted">
          Don't have an account? <Link to="/register" className="link">Create one</Link>
        </p>
      </form>
    </div>
  );
}
