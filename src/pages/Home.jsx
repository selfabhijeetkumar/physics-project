import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Home.css'

const features = [
    { icon: '📚', title: 'Interactive Learning', desc: 'Explore physics concepts through beautifully designed, interactive modules with real-world examples.' },
    { icon: '🧪', title: 'Live Simulations', desc: 'Adjust variables in real-time and witness physics come alive with hands-on virtual experiments.' },
    { icon: '❓', title: 'Smart Quizzes', desc: 'Test your understanding with adaptive quizzes that give instant feedback and explanations.' },
    { icon: '📈', title: 'Track Progress', desc: 'Monitor your learning journey with XP, levels, streak tracking, and achievement badges.' },
]

const stats = [
    { value: '6', label: 'Physics Modules' },
    { value: '30', label: 'Topic Lessons' },
    { value: '6', label: 'Simulations' },
    { value: '20+', label: 'Quiz Questions' },
]

export default function Home() {
    const { isLoggedIn } = useAuth()

    return (
        <div className="home-page page-enter" id="home-page">
            {/* Hero Section */}
            <section className="hero" id="hero-section">
                <div className="hero-bg-orbs">
                    <div className="orb orb-1" />
                    <div className="orb orb-2" />
                    <div className="orb orb-3" />
                </div>
                <div className="container hero-container">
                    <div className="hero-content animate-fade-in-up">
                        <div className="hero-badge">🌌 Welcome to PhysicsVerse</div>
                        <h1 className="hero-title">
                            Master the <span className="gradient-text">Universe</span><br />
                            One Law at a Time
                        </h1>
                        <p className="hero-description">
                            Your interactive gateway to understanding the fundamental laws that govern everything
                            — from the smallest particles to the vast cosmos. Learn, simulate, and test your knowledge
                            with our beautifully crafted physics platform.
                        </p>
                        <div className="hero-cta">
                            {isLoggedIn ? (
                                <Link to="/dashboard" className="btn-primary btn-hero" id="hero-dashboard-btn">
                                    Go to Dashboard <span>→</span>
                                </Link>
                            ) : (
                                <Link to="/login" className="btn-primary btn-hero" id="hero-get-started-btn">
                                    Get Started Free <span>→</span>
                                </Link>
                            )}
                            <a href="#features" className="btn-secondary btn-hero" id="hero-explore-btn">
                                Explore Features
                            </a>
                        </div>
                        <div className="hero-stats">
                            {stats.map((s, i) => (
                                <div key={i} className={`hero-stat animate-fade-in-up animate-delay-${i + 1}`}>
                                    <span className="stat-value">{s.value}</span>
                                    <span className="stat-label">{s.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="hero-visual animate-fade-in-up animate-delay-2">
                        <div className="hero-image-wrapper">
                            <img src="/hero-graphic.png" alt="Physics concepts visualization" className="hero-image" />
                            <div className="hero-image-glow" />
                        </div>
                        <div className="floating-formulas">
                            <span className="formula f1">E = mc²</span>
                            <span className="formula f2">F = ma</span>
                            <span className="formula f3">λ = h/p</span>
                            <span className="formula f4">V = IR</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section" id="features">
                <div className="container">
                    <h2 className="section-title gradient-text" style={{ textAlign: 'center' }}>Why PhysicsVerse?</h2>
                    <p className="section-subtitle" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto var(--space-2xl)' }}>
                        Everything you need to truly understand physics — not just memorize it.
                    </p>
                    <div className="features-grid">
                        {features.map((f, i) => (
                            <div key={i} className={`feature-card glass-card animate-fade-in-up animate-delay-${i + 1}`} id={`feature-card-${i}`}>
                                <div className="feature-icon">{f.icon}</div>
                                <h3 className="feature-title">{f.title}</h3>
                                <p className="feature-desc">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section" id="cta-section">
                <div className="container">
                    <div className="cta-card glass-card">
                        <h2 className="cta-title">Ready to Explore the Universe?</h2>
                        <p className="cta-text">Join thousands of students mastering physics through interactive simulations and guided learning.</p>
                        {isLoggedIn ? (
                            <Link to="/learn" className="btn-primary btn-hero">Start Learning →</Link>
                        ) : (
                            <Link to="/login" className="btn-primary btn-hero" id="cta-signup-btn">Create Free Account →</Link>
                        )}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer" id="footer">
                <div className="container footer-inner">
                    <div className="footer-brand">
                        <span className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem' }}>PhysicsVerse</span>
                        <p>Making physics accessible and exciting for everyone.</p>
                    </div>
                    <div className="footer-links">
                        <div>
                            <h4>Learn</h4>
                            <Link to="/learn">Modules</Link>
                            <Link to="/simulate">Simulations</Link>
                            <Link to="/quizzes">Quizzes</Link>
                        </div>
                        <div>
                            <h4>Support</h4>
                            <Link to="/help">Help Center</Link>
                            <Link to="/help">FAQ</Link>
                            <Link to="/help">Contact</Link>
                        </div>
                    </div>
                    <p className="footer-copy">© 2026 PhysicsVerse. Built with ❤️ for curious minds.</p>
                </div>
            </footer>
        </div>
    )
}
