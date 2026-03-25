import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

export default function Navbar() {
    const { user, logout, isLoggedIn } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    return (
        <nav className="navbar" id="main-navbar">
            <div className="navbar-inner">
                <NavLink to="/" className="navbar-brand" id="nav-home-link">
                    <div className="brand-icon">
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                            <circle cx="14" cy="14" r="4" fill="url(#grad1)" />
                            <ellipse cx="14" cy="14" rx="12" ry="5" stroke="url(#grad1)" strokeWidth="1.5" fill="none" opacity="0.7" />
                            <ellipse cx="14" cy="14" rx="12" ry="5" stroke="url(#grad2)" strokeWidth="1.5" fill="none" opacity="0.5" transform="rotate(60 14 14)" />
                            <ellipse cx="14" cy="14" rx="12" ry="5" stroke="url(#grad3)" strokeWidth="1.5" fill="none" opacity="0.5" transform="rotate(-60 14 14)" />
                            <defs>
                                <linearGradient id="grad1" x1="0" y1="0" x2="28" y2="28"><stop stopColor="#6366f1" /><stop offset="1" stopColor="#06b6d4" /></linearGradient>
                                <linearGradient id="grad2" x1="0" y1="0" x2="28" y2="28"><stop stopColor="#8b5cf6" /><stop offset="1" stopColor="#06b6d4" /></linearGradient>
                                <linearGradient id="grad3" x1="0" y1="0" x2="28" y2="28"><stop stopColor="#6366f1" /><stop offset="1" stopColor="#8b5cf6" /></linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <span className="brand-text">PhysicsVerse</span>
                </NavLink>

                {isLoggedIn && (
                    <div className="navbar-links" id="nav-links">
                        <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-dashboard">
                            <span className="nav-icon">📊</span> Dashboard
                        </NavLink>
                        <NavLink to="/learn" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-learn">
                            <span className="nav-icon">📚</span> Learn
                        </NavLink>
                        <NavLink to="/simulate" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-simulate">
                            <span className="nav-icon">🧪</span> Simulate
                        </NavLink>
                        <NavLink to="/quizzes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-quizzes">
                            <span className="nav-icon">❓</span> Quizzes
                        </NavLink>
                        <NavLink to="/progress" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-progress">
                            <span className="nav-icon">🏆</span> Progress
                        </NavLink>
                        <NavLink to="/help" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-help">
                            <span className="nav-icon">💡</span> Help
                        </NavLink>
                    </div>
                )}

                <div className="navbar-actions">
                    {isLoggedIn ? (
                        <div className="user-area">
                            <div className="user-avatar" id="user-avatar">
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                            <button className="btn-logout" onClick={handleLogout} id="logout-btn">
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <NavLink to="/login" className="btn-primary btn-nav-login" id="nav-login-btn">
                            Sign In
                        </NavLink>
                    )}
                </div>
            </div>
        </nav>
    )
}
