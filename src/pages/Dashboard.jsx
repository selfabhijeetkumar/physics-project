import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useProgress } from '../context/ProgressContext'
import { modules } from '../data/physicsData'
import './Dashboard.css'

const quickActions = [
    { icon: '📚', label: 'Learn', desc: 'Interactive modules', path: '/learn', color: '#6366f1' },
    { icon: '🧪', label: 'Simulate', desc: 'Hands-on experiments', path: '/simulate', color: '#06b6d4' },
    { icon: '❓', label: 'Quizzes', desc: 'Test knowledge', path: '/quizzes', color: '#f59e0b' },
    { icon: '🏆', label: 'Progress', desc: 'Your achievements', path: '/progress', color: '#10b981' },
]

export default function Dashboard() {
    const { user } = useAuth()
    const { progress } = useProgress()

    const completedCount = progress.completedModules.length
    const totalModules = modules.length
    const completionPct = Math.round((completedCount / totalModules) * 100)
    const quizCount = Object.keys(progress.quizScores).length

    return (
        <div className="dashboard-page page-enter" id="dashboard-page">
            <div className="container">
                {/* Welcome Banner */}
                <section className="dash-welcome animate-fade-in-up" id="welcome-banner">
                    <div className="welcome-content">
                        <h1 className="welcome-title">
                            Welcome back, <span className="gradient-text">{user?.name || 'Explorer'}</span> 👋
                        </h1>
                        <p className="welcome-sub">Ready to discover the laws of the universe today?</p>
                    </div>
                    <div className="welcome-stats">
                        <div className="ws-item">
                            <span className="ws-value">{progress.level}</span>
                            <span className="ws-label">Level</span>
                        </div>
                        <div className="ws-item">
                            <span className="ws-value">{progress.xp}</span>
                            <span className="ws-label">Total XP</span>
                        </div>
                        <div className="ws-item">
                            <span className="ws-value">🔥 {progress.streakDays}</span>
                            <span className="ws-label">Day Streak</span>
                        </div>
                    </div>
                </section>

                {/* Quick Actions */}
                <section className="dash-quick-actions" id="quick-actions">
                    <h2 className="dash-section-title">Quick Actions</h2>
                    <div className="quick-grid">
                        {quickActions.map((a, i) => (
                            <Link
                                key={a.label}
                                to={a.path}
                                className={`quick-card glass-card animate-fade-in-up animate-delay-${i + 1}`}
                                id={`quick-${a.label.toLowerCase()}`}
                                style={{ '--card-accent': a.color }}
                            >
                                <div className="quick-icon">{a.icon}</div>
                                <div>
                                    <h3 className="quick-label">{a.label}</h3>
                                    <p className="quick-desc">{a.desc}</p>
                                </div>
                                <span className="quick-arrow">→</span>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Progress Overview */}
                <section className="dash-overview" id="progress-overview">
                    <h2 className="dash-section-title">Your Progress</h2>
                    <div className="overview-grid">
                        <div className="overview-card glass-card animate-fade-in-up animate-delay-1" id="modules-progress">
                            <div className="ov-header">
                                <span className="ov-icon">📚</span>
                                <span className="ov-title">Modules Completed</span>
                            </div>
                            <div className="ov-big">{completedCount} / {totalModules}</div>
                            <div className="progress-bar-container">
                                <div className="progress-bar" style={{ width: `${completionPct}%` }} />
                            </div>
                            <span className="ov-sub">{completionPct}% complete</span>
                        </div>

                        <div className="overview-card glass-card animate-fade-in-up animate-delay-2" id="quizzes-taken">
                            <div className="ov-header">
                                <span className="ov-icon">❓</span>
                                <span className="ov-title">Quizzes Taken</span>
                            </div>
                            <div className="ov-big">{quizCount}</div>
                            <span className="ov-sub">
                                {quizCount > 0
                                    ? `Avg: ${Math.round(Object.values(progress.quizScores).reduce((a, b) => a + b, 0) / quizCount * 100)}%`
                                    : 'Take your first quiz!'}
                            </span>
                        </div>

                        <div className="overview-card glass-card animate-fade-in-up animate-delay-3" id="experiments-run">
                            <div className="ov-header">
                                <span className="ov-icon">🧪</span>
                                <span className="ov-title">Experiments Run</span>
                            </div>
                            <div className="ov-big">{progress.experimentsRun}</div>
                            <span className="ov-sub">Keep experimenting!</span>
                        </div>

                        <div className="overview-card glass-card animate-fade-in-up animate-delay-4" id="xp-card">
                            <div className="ov-header">
                                <span className="ov-icon">⭐</span>
                                <span className="ov-title">Experience Points</span>
                            </div>
                            <div className="ov-big">{progress.xp} XP</div>
                            <div className="progress-bar-container">
                                <div className="progress-bar xp-bar" style={{ width: `${(progress.xp % 200) / 2}%` }} />
                            </div>
                            <span className="ov-sub">{200 - (progress.xp % 200)} XP to next level</span>
                        </div>
                    </div>
                </section>

                {/* Continue Learning */}
                <section className="dash-continue" id="continue-learning">
                    <h2 className="dash-section-title">Continue Learning</h2>
                    <div className="modules-grid">
                        {modules.map((m, i) => {
                            const isCompleted = progress.completedModules.includes(m.id)
                            return (
                                <Link
                                    key={m.id}
                                    to={`/learn/${m.id}`}
                                    className={`module-card glass-card animate-fade-in-up animate-delay-${(i % 5) + 1}`}
                                    id={`module-${m.id}`}
                                    style={{ '--card-accent': m.color }}
                                >
                                    <div className="module-top">
                                        <span className="module-icon">{m.icon}</span>
                                        {isCompleted && <span className="module-badge">✅ Done</span>}
                                    </div>
                                    <h3 className="module-title">{m.title}</h3>
                                    <p className="module-desc">{m.description}</p>
                                    <div className="module-meta">
                                        <span className="module-diff" style={{ color: m.color }}>{m.difficulty}</span>
                                        <span className="module-dur">⏱ {m.duration}</span>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                </section>
            </div>
        </div>
    )
}
