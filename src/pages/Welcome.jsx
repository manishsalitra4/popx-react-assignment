import React from 'react'
import { Link } from 'react-router-dom'
import '../styles.css'


export default function Welcome(){
  return (
    <div className="welcome-page">
      <div className="title-block">
        <h1>Welcome to PopX</h1>
      </div>
      <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <div className="footer-actions">
        <Link to="/register" className="btn btn-primary">
          <span>Create Account</span>
        </Link>
        <Link to="/login" className="btn btn-ghost">
          <span>Already Registered? Login</span>
        </Link>
      </div>
    </div>
  )
}
