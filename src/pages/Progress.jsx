import { useProgress } from '../context/ProgressContext'
import { modules, quizzes } from '../data/physicsData'
import './Progress.css'

const levelTitles = ['Novice', 'Student', 'Scholar', 'Physicist', 'Theorist', 'Master', 'Einstein']

export default function Progress() {
    const { progress } = useProgress()

    const currentLevelTitle = levelTitles[Math.min(progress.level - 1, levelTitles.length - 1)]
    const xpInLevel = progress.xp % 200
    const xpForNextLevel = 200
    const xpPct = Math.round((xpInLevel / xpForNextLevel) * 100)

    const totalModules = modules.length
    const completedModules = progress.completedModules.length
    const modulePct = Math.round((completedModules / totalModules) * 100)

    const quizEntries = Object.entries(progress.quizScores)
    const avgScore = quizEntries.length > 0
        ? Math.round(quizEntries.reduce((a, [, v]) => a + v, 0) / quizEntries.length * 100)
        : 0

    const achievements = [
        { icon: '🚀', title: 'First Steps', desc: 'Complete your first module', unlocked: completedModules >= 1 },
        { icon: '🧠', title: 'Quick Learner', desc: 'Complete 3 modules', unlocked: completedModules >= 3 },
        { icon: '🎓', title: 'Scholar', desc: 'Complete all modules', unlocked: completedModules === totalModules },
        { icon: '🧪', title: 'Experimenter', desc: 'Run 5 experiments', unlocked: progress.experimentsRun >= 5 },
        { icon: '🔬', title: 'Lab Veteran', desc: 'Run 20 experiments', unlocked: progress.experimentsRun >= 20 },
        { icon: '📝', title: 'Quiz Starter', desc: 'Take your first quiz', unlocked: quizEntries.length >= 1 },
        { icon: '💯', title: 'Perfect Score', desc: 'Score 100% on any quiz', unlocked: quizEntries.some(([, v]) => v === 1) },
        { icon: '⭐', title: 'XP Hunter', desc: 'Earn 500 XP', unlocked: progress.xp >= 500 },
        { icon: '🏆', title: 'Legend', desc: 'Reach Level 5', unlocked: progress.level >= 5 },
    ]

    const unlockedCount = achievements.filter(a => a.unlocked).length

    return (
        <div className="progress-page page-enter" id="progress-page">
            <div className="container">
                <div className="prog-header animate-fade-in-up">
                    <h1 className="section-title gradient-text">Your Progress</h1>
                    <p className="section-subtitle">Track your learning journey and unlock achievements as you master physics.</p>
                </div>

                {/* Level Card */}
                <div className="prog-level-card glass-card animate-fade-in-up" id="level-card">
                    <div className="level-info">
                        <div className="level-badge" style={{ background: `conic-gradient(var(--primary-500) ${xpPct}%, rgba(99,102,241,0.1) ${xpPct}%)` }}>
                            <span className="level-num">{progress.level}</span>
                        </div>
                        <div className="level-details">
                            <h2 className="level-title">{currentLevelTitle}</h2>
                            <p className="level-xp">{progress.xp} XP total • {xpInLevel} / {xpForNextLevel} to next level</p>
                            <div className="level-bar-container">
                                <div className="level-bar" style={{ width: `${xpPct}%` }} />
                            </div>
                        </div>
                    </div>
                    <div className="level-stats">
                        <div className="ls-item">
                            <span className="ls-icon">🔥</span>
                            <span className="ls-val">{progress.streakDays}</span>
                            <span className="ls-label">Day Streak</span>
                        </div>
                        <div className="ls-item">
                            <span className="ls-icon">🏅</span>
                            <span className="ls-val">{unlockedCount}/{achievements.length}</span>
                            <span className="ls-label">Badges</span>
                        </div>
                        <div className="ls-item">
                            <span className="ls-icon">🧪</span>
                            <span className="ls-val">{progress.experimentsRun}</span>
                            <span className="ls-label">Experiments</span>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="prog-stats-grid">
                    <div className="prog-stat-card glass-card animate-fade-in-up animate-delay-1" id="modules-stat">
                        <div className="psc-circle" style={{ '--pct': modulePct, '--clr': '#6366f1' }}>
                            <span>{modulePct}%</span>
                        </div>
                        <h3>Modules</h3>
                        <p>{completedModules} of {totalModules} completed</p>
                    </div>
                    <div className="prog-stat-card glass-card animate-fade-in-up animate-delay-2" id="quizzes-stat">
                        <div className="psc-circle" style={{ '--pct': avgScore, '--clr': '#f59e0b' }}>
                            <span>{avgScore}%</span>
                        </div>
                        <h3>Quiz Average</h3>
                        <p>{quizEntries.length} quizzes taken</p>
                    </div>
                    <div className="prog-stat-card glass-card animate-fade-in-up animate-delay-3" id="experiments-stat">
                        <div className="psc-circle" style={{ '--pct': Math.min(progress.experimentsRun * 5, 100), '--clr': '#06b6d4' }}>
                            <span>{progress.experimentsRun}</span>
                        </div>
                        <h3>Experiments</h3>
                        <p>Simulations run</p>
                    </div>
                </div>

                {/* Module Completion Detail */}
                <div className="prog-modules animate-fade-in-up animate-delay-2">
                    <h2 className="prog-sub-title">Module Progress</h2>
                    <div className="prog-module-list">
                        {modules.map(m => {
                            const done = progress.completedModules.includes(m.id)
                            return (
                                <div key={m.id} className={`prog-module-item glass-card ${done ? 'completed' : ''}`} id={`prog-${m.id}`}>
                                    <span className="pm-icon">{m.icon}</span>
                                    <div className="pm-info">
                                        <span className="pm-name">{m.title}</span>
                                        <span className="pm-status" style={{ color: done ? 'var(--accent-emerald)' : 'var(--text-muted)' }}>
                                            {done ? '✅ Completed' : '⏳ In Progress'}
                                        </span>
                                    </div>
                                    <div className="pm-bar-container">
                                        <div className="pm-bar" style={{ width: done ? '100%' : '0%', background: m.color }} />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Quiz Scores */}
                {quizEntries.length > 0 && (
                    <div className="prog-quiz-scores animate-fade-in-up animate-delay-3">
                        <h2 className="prog-sub-title">Quiz Scores</h2>
                        <div className="prog-quiz-list">
                            {quizEntries.map(([qId, score]) => {
                                const quiz = quizzes.find(q => q.id === qId)
                                if (!quiz) return null
                                const pct = Math.round(score * 100)
                                return (
                                    <div key={qId} className="prog-quiz-item glass-card" id={`score-${qId}`}>
                                        <span className="pqi-icon">{quiz.icon}</span>
                                        <span className="pqi-name">{quiz.title}</span>
                                        <div className="pqi-bar-container">
                                            <div className="pqi-bar" style={{ width: `${pct}%`, background: quiz.color }} />
                                        </div>
                                        <span className="pqi-score" style={{ color: quiz.color }}>{pct}%</span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                )}

                {/* Achievements */}
                <div className="prog-achievements animate-fade-in-up animate-delay-4">
                    <h2 className="prog-sub-title">Achievements</h2>
                    <div className="achievements-grid">
                        {achievements.map((a, i) => (
                            <div
                                key={i}
                                className={`achievement-card glass-card ${a.unlocked ? 'unlocked' : 'locked'}`}
                                id={`achievement-${i}`}
                            >
                                <span className="ach-icon">{a.unlocked ? a.icon : '🔒'}</span>
                                <h4 className="ach-title">{a.title}</h4>
                                <p className="ach-desc">{a.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
