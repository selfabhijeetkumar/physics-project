import { useState } from 'react'
import { quizzes } from '../data/physicsData'
import { useProgress } from '../context/ProgressContext'
import './Quizzes.css'

export default function Quizzes() {
    const [activeQuiz, setActiveQuiz] = useState(null)
    const [currentQ, setCurrentQ] = useState(0)
    const [selected, setSelected] = useState(null)
    const [showFeedback, setShowFeedback] = useState(false)
    const [answers, setAnswers] = useState([])
    const [finished, setFinished] = useState(false)
    const { recordQuiz } = useProgress()

    const startQuiz = (quiz) => {
        setActiveQuiz(quiz)
        setCurrentQ(0)
        setSelected(null)
        setShowFeedback(false)
        setAnswers([])
        setFinished(false)
    }

    const submitAnswer = () => {
        if (selected === null) return
        setShowFeedback(true)
    }

    const nextQuestion = () => {
        const isCorrect = selected === activeQuiz.questions[currentQ].correct
        const newAnswers = [...answers, { selected, isCorrect }]
        setAnswers(newAnswers)

        if (currentQ < activeQuiz.questions.length - 1) {
            setCurrentQ(currentQ + 1)
            setSelected(null)
            setShowFeedback(false)
        } else {
            const score = newAnswers.filter(a => a.isCorrect).length / newAnswers.length
            recordQuiz(activeQuiz.id, score)
            setFinished(true)
        }
    }

    const resetQuiz = () => {
        setActiveQuiz(null)
        setFinished(false)
    }

    if (finished) {
        const correctCount = answers.filter(a => a.isCorrect).length
        const totalCount = answers.length
        const pct = Math.round((correctCount / totalCount) * 100)

        return (
            <div className="quizzes-page page-enter" id="quiz-results-page">
                <div className="container">
                    <div className="quiz-results animate-fade-in-up">
                        <div className="results-card glass-card">
                            <div className="results-icon">
                                {pct >= 80 ? '🏆' : pct >= 60 ? '⭐' : '💪'}
                            </div>
                            <h2 className="results-title">
                                {pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Good Job!' : 'Keep Practicing!'}
                            </h2>
                            <div className="results-score">
                                <div className="score-circle" style={{ '--pct': pct }}>
                                    <span className="score-num">{pct}%</span>
                                </div>
                            </div>
                            <p className="results-detail">{correctCount} out of {totalCount} correct</p>
                            <p className="results-xp">+{Math.round((correctCount / totalCount) * 30)} XP earned!</p>

                            <div className="results-breakdown">
                                {activeQuiz.questions.map((q, i) => (
                                    <div key={i} className={`breakdown-item ${answers[i]?.isCorrect ? 'correct' : 'wrong'}`}>
                                        <span className="breakdown-num">Q{i + 1}</span>
                                        <span className="breakdown-status">{answers[i]?.isCorrect ? '✅' : '❌'}</span>
                                        <span className="breakdown-text">{q.q.substring(0, 50)}...</span>
                                    </div>
                                ))}
                            </div>

                            <div className="results-actions">
                                <button className="btn-primary" onClick={() => startQuiz(activeQuiz)} id="retry-quiz-btn">
                                    Retry Quiz
                                </button>
                                <button className="btn-secondary" onClick={resetQuiz} id="all-quizzes-btn">
                                    All Quizzes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (activeQuiz) {
        const question = activeQuiz.questions[currentQ]
        const isCorrect = selected === question.correct

        return (
            <div className="quizzes-page page-enter" id="quiz-active-page">
                <div className="container">
                    <div className="quiz-active animate-fade-in-up">
                        <button className="back-link" onClick={resetQuiz} id="back-to-quizzes">← All Quizzes</button>

                        <div className="quiz-progress-bar">
                            <div className="quiz-progress-fill" style={{ width: `${((currentQ + 1) / activeQuiz.questions.length) * 100}%`, background: activeQuiz.color }} />
                        </div>

                        <div className="quiz-q-header">
                            <span className="quiz-q-num" style={{ color: activeQuiz.color }}>
                                Question {currentQ + 1} / {activeQuiz.questions.length}
                            </span>
                            <span className="quiz-q-module">{activeQuiz.icon} {activeQuiz.title}</span>
                        </div>

                        <div className="quiz-question glass-card" key={currentQ}>
                            <h2 className="quiz-q-text animate-fade-in">{question.q}</h2>

                            <div className="quiz-options">
                                {question.options.map((opt, i) => {
                                    let optClass = 'quiz-option'
                                    if (showFeedback) {
                                        if (i === question.correct) optClass += ' correct'
                                        else if (i === selected && !isCorrect) optClass += ' wrong'
                                    } else if (selected === i) {
                                        optClass += ' selected'
                                    }

                                    return (
                                        <button
                                            key={i}
                                            className={optClass}
                                            onClick={() => !showFeedback && setSelected(i)}
                                            disabled={showFeedback}
                                            id={`quiz-option-${i}`}
                                        >
                                            <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                                            <span className="opt-text">{opt}</span>
                                            {showFeedback && i === question.correct && <span className="opt-check">✓</span>}
                                            {showFeedback && i === selected && !isCorrect && <span className="opt-check">✗</span>}
                                        </button>
                                    )
                                })}
                            </div>

                            {showFeedback && (
                                <div className={`quiz-explanation animate-fade-in ${isCorrect ? 'correct' : 'wrong'}`}>
                                    <span className="exp-icon">{isCorrect ? '✅' : '💡'}</span>
                                    <div>
                                        <strong>{isCorrect ? 'Correct!' : 'Not quite.'}</strong>
                                        <p>{question.explanation}</p>
                                    </div>
                                </div>
                            )}

                            <div className="quiz-actions">
                                {!showFeedback ? (
                                    <button
                                        className="btn-primary"
                                        onClick={submitAnswer}
                                        disabled={selected === null}
                                        id="submit-answer-btn"
                                    >
                                        Submit Answer
                                    </button>
                                ) : (
                                    <button className="btn-primary" onClick={nextQuestion} id="next-question-btn">
                                        {currentQ < activeQuiz.questions.length - 1 ? 'Next Question →' : 'See Results'}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="quizzes-page page-enter" id="quizzes-list-page">
            <div className="container">
                <div className="quiz-header animate-fade-in-up">
                    <h1 className="section-title gradient-text">Physics Quizzes</h1>
                    <p className="section-subtitle">Test your understanding with instant feedback. Each question comes with detailed explanations.</p>
                </div>

                <div className="quiz-grid">
                    {quizzes.map((quiz, i) => (
                        <button
                            key={quiz.id}
                            className={`quiz-card glass-card animate-fade-in-up animate-delay-${(i % 5) + 1}`}
                            onClick={() => startQuiz(quiz)}
                            style={{ '--card-accent': quiz.color }}
                            id={`quiz-${quiz.id}`}
                        >
                            <span className="quiz-card-icon">{quiz.icon}</span>
                            <h3 className="quiz-card-title">{quiz.title}</h3>
                            <p className="quiz-card-info">{quiz.questions.length} questions</p>
                            <span className="quiz-card-cta" style={{ color: quiz.color }}>Start Quiz →</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
