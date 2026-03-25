import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { modules } from '../data/physicsData'
import { useProgress } from '../context/ProgressContext'
import './Learn.css'

function ModuleList() {
    const { progress } = useProgress()

    return (
        <div className="learn-list" id="learn-list">
            <div className="learn-header animate-fade-in-up">
                <h1 className="section-title gradient-text">Learn Physics</h1>
                <p className="section-subtitle">Choose a module to start your journey through the fundamental concepts of physics.</p>
            </div>
            <div className="learn-grid">
                {modules.map((m, i) => {
                    const isCompleted = progress.completedModules.includes(m.id)
                    return (
                        <Link
                            key={m.id}
                            to={`/learn/${m.id}`}
                            className={`learn-card glass-card animate-fade-in-up animate-delay-${(i % 5) + 1}`}
                            id={`learn-${m.id}`}
                            style={{ '--card-accent': m.color }}
                        >
                            <div className="lc-icon">{m.icon}</div>
                            <h3 className="lc-title">{m.title}</h3>
                            <p className="lc-desc">{m.description}</p>
                            <div className="lc-footer">
                                <span className="lc-topics">{m.topics.length} topics</span>
                                <span className="lc-difficulty" style={{ color: m.color }}>{m.difficulty}</span>
                                <span className="lc-duration">⏱ {m.duration}</span>
                            </div>
                            {isCompleted && <div className="lc-completed-badge">✅ Completed</div>}
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}

function ModuleDetail() {
    const { moduleId } = useParams()
    const mod = modules.find(m => m.id === moduleId)
    const [activeTopic, setActiveTopic] = useState(0)
    const { completeModule, progress } = useProgress()
    const isCompleted = progress.completedModules.includes(moduleId)

    if (!mod) {
        return (
            <div className="learn-empty">
                <h2>Module not found</h2>
                <Link to="/learn" className="btn-primary">Back to Modules</Link>
            </div>
        )
    }

    const topic = mod.topics[activeTopic]

    return (
        <div className="module-detail animate-fade-in-up" id="module-detail">
            <Link to="/learn" className="back-link" id="back-to-modules">← All Modules</Link>

            <div className="md-header" style={{ '--card-accent': mod.color }}>
                <span className="md-icon">{mod.icon}</span>
                <div>
                    <h1 className="md-title">{mod.title}</h1>
                    <p className="md-sub">{mod.description}</p>
                </div>
            </div>

            <div className="md-layout">
                {/* Sidebar */}
                <div className="md-sidebar glass-card">
                    <h3 className="md-sidebar-title">Topics</h3>
                    {mod.topics.map((t, i) => (
                        <button
                            key={i}
                            className={`md-topic-btn ${activeTopic === i ? 'active' : ''}`}
                            onClick={() => setActiveTopic(i)}
                            style={{ '--card-accent': mod.color }}
                            id={`topic-btn-${i}`}
                        >
                            <span className="topic-num">{String(i + 1).padStart(2, '0')}</span>
                            <span>{t.name}</span>
                        </button>
                    ))}
                    {!isCompleted && (
                        <button
                            className="btn-primary md-complete-btn"
                            onClick={() => completeModule(moduleId)}
                            id="complete-module-btn"
                        >
                            Mark as Complete ✓
                        </button>
                    )}
                    {isCompleted && (
                        <div className="md-completed-msg">✅ Module Completed! +50 XP</div>
                    )}
                </div>

                {/* Content */}
                <div className="md-content glass-card" key={activeTopic}>
                    <div className="md-content-inner animate-fade-in">
                        <div className="md-topic-header">
                            <span className="md-topic-number" style={{ color: mod.color }}>
                                {String(activeTopic + 1).padStart(2, '0')}
                            </span>
                            <h2 className="md-topic-name">{topic.name}</h2>
                        </div>

                        <div className="md-topic-body">
                            <p className="md-topic-text">{topic.content}</p>

                            <div className="md-formula-card" style={{ '--card-accent': mod.color }}>
                                <span className="md-formula-label">Key Formula</span>
                                <div className="md-formula">{topic.formula}</div>
                            </div>
                        </div>

                        <div className="md-nav-buttons">
                            <button
                                className="btn-secondary"
                                disabled={activeTopic === 0}
                                onClick={() => setActiveTopic(activeTopic - 1)}
                                id="prev-topic-btn"
                            >
                                ← Previous
                            </button>
                            <span className="md-page-indicator">
                                {activeTopic + 1} / {mod.topics.length}
                            </span>
                            <button
                                className="btn-secondary"
                                disabled={activeTopic === mod.topics.length - 1}
                                onClick={() => setActiveTopic(activeTopic + 1)}
                                id="next-topic-btn"
                            >
                                Next →
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function Learn() {
    const { moduleId } = useParams()

    return (
        <div className="learn-page page-enter" id="learn-page">
            <div className="container">
                {moduleId ? <ModuleDetail /> : <ModuleList />}
            </div>
        </div>
    )
}
