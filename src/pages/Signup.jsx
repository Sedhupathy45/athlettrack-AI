import React from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

const Signup = () => {
    return (
        <div className="auth-page fade-in">
            <div className="auth-card card">
                <h2>Join AthleteTrack</h2>
                <p className="text-muted">Start your journey to peak performance.</p>

                <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="John Doe" />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="athlete@example.com" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="••••••••" />
                    </div>
                    <Link to="/app" className="btn btn-primary full-width">Create Account</Link>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login" className="text-gradient">Log In</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
