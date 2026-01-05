import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { WashingMachine, User, LogOut, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    return (
        <nav className="navbar glass">
            <div className="navbar-container">
                {/* Logo */}
                <Link to="/" className="nav-brand">
                    <div className="brand-icon">
                        <WashingMachine size={24} color="white" />
                    </div>
                    <span className="brand-text">LMS Premium</span>
                </Link>

                {/* Desktop Menu */}
                <div className={`nav-links ${isOpen ? 'mobile-open' : ''}`}>
                    {!user && (
                        <>
                            <a href="#features" className="nav-link">Features</a>
                            <a href="#roles" className="nav-link">Roles</a>
                            <a href="#about" className="nav-link">About</a>
                        </>
                    )}

                    <div className="nav-auth">
                        {user ? (
                            <>
                                <div className="user-badge">
                                    <User size={16} />
                                    <span>{user.name}</span>
                                </div>
                                <button onClick={logout} className="logout-btn" title="Logout">
                                    <LogOut size={20} />
                                </button>
                            </>
                        ) : (
                            <Link to="/login" className="btn btn-primary">
                                Get Started
                            </Link>
                        )}
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>
        </nav>
    );
}
