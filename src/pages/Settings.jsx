import React, { useEffect, useState } from 'react';
import '../styles.css'


const demoAvatar = 'https://i.pravatar.cc/112?img=47';

export default function Settings() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('user') || 'null');
    const auth = JSON.parse(localStorage.getItem('auth') || 'null');
    if (u) setUser(u);
    else if (auth) setUser({ email: auth.email, name: 'Marry Doe', isAgency: 'yes', company: 'Acme' });
    else setUser({ name: 'Guest User', email: 'guest@example.com' });
  }, []);

  if (!user) return null;

  return (
    <div className="settings-page">
      <div className="title-block">
        <h1>Account Settings</h1>
      </div>
      <div className="card" style={{ background: '#F7F8F9' , padding: '30px 20px', border: 0 }}>
        <div className="user-info">
          <div className="avatar-wrapper">
            <img className="avatar" src={user.avatarUrl || demoAvatar} alt="avatar" />
            <i className="fa-solid fa-camera camera-icon"></i>
          </div>
          <div className="text">
            <strong className="name">{user.name || 'Marry Doe'}</strong>
            <span className="email">{user.email || 'marry@example.com'}</span>
          </div>
        </div>

        <p className="description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Ut enim ad minim veniam.
        </p>
      </div>
    </div>
  );
}
