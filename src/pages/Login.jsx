import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Login.css'

export default function Login() {
    const [mode, setMode] = useState('login') // login | signup
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')
    const [error, setError] = useState('')
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')
        if (!email || !password) {
            setError('Please fill in all fields')
            return
        }
        if (mode === 'signup' && !name) {
            setError('Please enter your name')
            return
        }
        login({ email, name: name || email.split('@')[0], avatar: null })
        navigate('/dashboard')
    }

    const handleSocial = (provider) => {
        login({ email: `user@${provider}.com`, name: `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`, provider })
        navigate('/dashboard')
    }

    return (
        <div className="login-page page-enter" id="login-page">
            <div className="login-bg-effects">
                <div className="login-orb lo-1" />
                <div className="login-orb lo-2" />
                <div className="login-grid-bg" />
            </div>

            <div className="login-container">
                <div className="login-card glass-card animate-fade-in-up" id="login-card">
                    <div className="login-header">
                        <div className="login-icon">
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                <circle cx="20" cy="20" r="6" fill="url(#lg1)" />
                                <ellipse cx="20" cy="20" rx="16" ry="7" stroke="url(#lg1)" strokeWidth="1.5" fill="none" opacity="0.6" />
                                <ellipse cx="20" cy="20" rx="16" ry="7" stroke="url(#lg1)" strokeWidth="1.5" fill="none" opacity="0.4" transform="rotate(60 20 20)" />
                                <ellipse cx="20" cy="20" rx="16" ry="7" stroke="url(#lg1)" strokeWidth="1.5" fill="none" opacity="0.4" transform="rotate(-60 20 20)" />
                                <defs><linearGradient id="lg1" x1="0" y1="0" x2="40" y2="40"><stop stopColor="#6366f1" /><stop offset="1" stopColor="#06b6d4" /></linearGradient></defs>
                            </svg>
                        </div>
                        <h1 className="login-title">
                            {mode === 'login' ? 'Welcome Back' : 'Join PhysicsVerse'}
                        </h1>
                        <p className="login-subtitle">
                            {mode === 'login' ? 'Sign in to continue your physics journey' : 'Create your account and start exploring'}
                        </p>
                    </div>

                    {/* Social Buttons */}
                    <div className="social-buttons" id="social-login-buttons">
                        <button className="social-btn google" onClick={() => handleSocial('google')} id="google-signin-btn">
                            <svg width="18" height="18" viewBox="0 0 18 18"><path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4" /><path d="M9.003 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009.003 18z" fill="#34A853" /><path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" /><path d="M9.003 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.464.891 11.428 0 9.002 0A8.997 8.997 0 00.957 4.958L3.964 7.29c.708-2.127 2.692-3.71 5.036-3.71z" fill="#EA4335" /></svg>
                            Continue with Google
                        </button>
                        <button className="social-btn github" onClick={() => handleSocial('github')} id="github-signin-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>
                            Continue with GitHub
                        </button>
                    </div>

                    <div className="login-divider">
                        <span>or continue with email</span>
                    </div>

                    {/* Email Form */}
                    <form className="login-form" onSubmit={handleSubmit} id="login-form">
                        {mode === 'signup' && (
                            <div className="form-group animate-fade-in">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    id="name-input"
                                    type="text"
                                    placeholder="Albert Einstein"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        )}
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email-input"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password-input"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        {error && <p className="form-error">{error}</p>}
                        <button type="submit" className="btn-primary btn-login" id="submit-btn">
                            {mode === 'login' ? 'Sign In' : 'Create Account'}
                        </button>
                    </form>

                    <p className="login-toggle">
                        {mode === 'login' ? (
                            <>Don't have an account? <button onClick={() => setMode('signup')} id="switch-to-signup">Sign up</button></>
                        ) : (
                            <>Already have an account? <button onClick={() => setMode('login')} id="switch-to-login">Sign in</button></>
                        )}
                    </p>
                </div>
            </div>
        </div>
    )
}
