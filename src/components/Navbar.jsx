import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass" style={{ padding: '15px 0', position: 'sticky', top: 0, zIndex: 1000, marginBottom: '40px' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '24px', fontWeight: '800', color: 'var(--primary-color)' }}>
                    ArticleHub<span style={{ color: '#64748b' }}>.AI</span>
                </Link>

                <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                    <Link to="/">Home</Link>
                    {user ? (
                        <>
                            <Link to="/create">New Article</Link>
                            <Link to="/dashboard">My Articles</Link>
                            <button onClick={handleLogout} style={{ background: 'none', color: '#ef4444', fontWeight: '500' }}>
                                Logout
                            </button>
                            <span style={{ color: '#64748b', fontSize: '14px' }}>Hi, {user.username}</span>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/signup" className="btn-primary" style={{ borderRadius: '8px', padding: '8px 16px' }}>Signup</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
