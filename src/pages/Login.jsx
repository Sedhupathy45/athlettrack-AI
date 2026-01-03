import React from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

const Login = () => {
    return (
        <div className="auth-page fade-in">
            <div className="auth-card card">
                <h2>Welcome Back</h2>
                <p className="text-muted">Enter your credentials to access your account.</p>

                <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="athlete@example.com" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="••••••••" />
                    </div>
                    <Link to="/app" className="btn btn-primary full-width">Sign In</Link>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/signup" className="text-gradient">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
