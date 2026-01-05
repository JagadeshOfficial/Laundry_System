import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../utils/roles';
import { WashingMachine } from 'lucide-react';
import './Login.css';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [role, setRole] = useState(ROLES.CUSTOMER);

    const handleSubmit = (e) => {
        e.preventDefault();
        login(role);
        navigate('/');
    };

    return (
        <div className="login-page">
            <div className="login-card glass-panel">
                <div className="login-header">
                    <div className="login-logo">
                        <WashingMachine size={32} color="white" />
                    </div>
                    <h2>Welcome Back</h2>
                    <p>Login to your account</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label>Select Role (Simulation)</label>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="form-select"
                        >
                            {Object.values(ROLES).map(r => (
                                <option key={r} value={r}>{r}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="user@example.com" className="form-input" />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="••••••••" className="form-input" />
                    </div>

                    <button type="submit" className="btn btn-primary w-full">
                        Login
                    </button>
                </form>

                <div className="login-footer">
                    <p>Don't have an account? <a href="#" className="text-indigo-400">Sign up</a></p>
                </div>
            </div>
        </div>
    );
}
