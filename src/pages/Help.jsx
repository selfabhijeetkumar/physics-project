import { useState } from 'react'
import './Help.css'

const faqs = [
    {
        q: 'How do I start learning?',
        a: 'Head to the "Learn" section from the dashboard or navigation. Choose any physics module to begin. Each module contains 5 topics with detailed explanations and key formulas. You can mark modules as complete to track your progress.',
    },
    {
        q: 'How do simulations work?',
        a: 'In the "Simulate" section, select an experiment and use the sliders to adjust variables in real time. The canvas will animate the physics while the results panel shows calculated values. Each experiment includes a tooltip explaining what to look for.',
    },
    {
        q: 'How are quizzes scored?',
        a: 'Each quiz presents one question at a time. Select your answer and click "Submit Answer" to see if you\'re correct. After answering all questions, you\'ll see your total score as a percentage, a breakdown of each question, and XP earned.',
    },
    {
        q: 'What is XP and how do I level up?',
        a: 'XP (Experience Points) are earned by completing modules (+50 XP), taking quizzes (up to +30 XP), and running experiments (+10 XP). You need 200 XP to advance each level. Your current level and XP are shown on the dashboard and progress pages.',
    },
    {
        q: 'How do achievements work?',
        a: 'Achievements are badges unlocked by reaching milestones — completing modules, running experiments, acing quizzes, and accumulating XP. Check the Progress page to see all available achievements and which ones you\'ve unlocked.',
    },
    {
        q: 'Is my progress saved?',
        a: 'Yes! All your progress — completed modules, quiz scores, experiment count, and XP — is automatically saved in your browser\'s local storage. It will persist between sessions as long as you use the same browser.',
    },
    {
        q: 'Can I retake quizzes?',
        a: 'Absolutely! You can retake any quiz as many times as you like. Your most recent score will be recorded. Practice makes perfect!',
    },
    {
        q: 'What physics topics are covered?',
        a: 'We cover 6 major areas: Classical Mechanics, Waves & Optics, Electricity & Magnetism, Thermodynamics, Quantum Physics, and Special Relativity. Each module has 5 in-depth topics with formulas and real-world explanations.',
    },
]

const guides = [
    { icon: '📚', title: 'Learning Path', desc: 'Start with Mechanics → Waves → Electricity → Thermo → Quantum → Relativity for the most logical progression.' },
    { icon: '🧪', title: 'Experiment Tips', desc: 'Try extreme values in simulations to see edge cases. Compare results at different settings to build intuition.' },
    { icon: '❓', title: 'Quiz Strategy', desc: 'Read each question carefully. Eliminate obviously wrong answers. Pay attention to units in calculations.' },
    { icon: '⭐', title: 'Maximize XP', desc: 'Complete all modules, ace every quiz, and run lots of experiments to level up fast and unlock all achievements.' },
]

export default function Help() {
    const [openFaq, setOpenFaq] = useState(null)

    return (
        <div className="help-page page-enter" id="help-page">
            <div className="container">
                <div className="help-header animate-fade-in-up">
                    <h1 className="section-title gradient-text">Help Center</h1>
                    <p className="section-subtitle">Everything you need to get the most out of PhysicsVerse.</p>
                </div>

                {/* Quick Guides */}
                <section className="help-guides" id="help-guides">
                    <h2 className="help-sub-title">Quick Guides</h2>
                    <div className="guides-grid">
                        {guides.map((g, i) => (
                            <div key={i} className={`guide-card glass-card animate-fade-in-up animate-delay-${i + 1}`} id={`guide-${i}`}>
                                <span className="guide-icon">{g.icon}</span>
                                <h3 className="guide-title">{g.title}</h3>
                                <p className="guide-desc">{g.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* FAQ */}
                <section className="help-faq" id="help-faq">
                    <h2 className="help-sub-title">Frequently Asked Questions</h2>
                    <div className="faq-list">
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className={`faq-item glass-card ${openFaq === i ? 'open' : ''}`}
                                id={`faq-${i}`}
                            >
                                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                                    <span className="faq-q-text">{faq.q}</span>
                                    <span className="faq-toggle">{openFaq === i ? '−' : '+'}</span>
                                </button>
                                {openFaq === i && (
                                    <div className="faq-answer animate-fade-in">
                                        <p>{faq.a}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact / Support */}
                <section className="help-contact animate-fade-in-up" id="help-contact">
                    <div className="contact-card glass-card">
                        <div className="contact-icon">💬</div>
                        <h2 className="contact-title">Still need help?</h2>
                        <p className="contact-desc">
                            We're here to support your learning journey. Reach out and we'll get back to you promptly.
                        </p>
                        <div className="contact-options">
                            <div className="contact-option">
                                <span className="co-icon">📧</span>
                                <div>
                                    <strong>Email Support</strong>
                                    <p>support@physicsverse.app</p>
                                </div>
                            </div>
                            <div className="contact-option">
                                <span className="co-icon">💡</span>
                                <div>
                                    <strong>Feature Request</strong>
                                    <p>Let us know what you'd like to see next!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Keyboard Shortcuts */}
                <section className="help-shortcuts animate-fade-in-up" id="help-shortcuts">
                    <h2 className="help-sub-title">Tips & Shortcuts</h2>
                    <div className="shortcuts-grid glass-card">
                        <div className="shortcut-item">
                            <span className="sc-keys">Navigate</span>
                            <span className="sc-desc">Use the navigation bar to quickly switch between sections</span>
                        </div>
                        <div className="shortcut-item">
                            <span className="sc-keys">Experiments</span>
                            <span className="sc-desc">Hover over experiment icons to see helpful tooltips</span>
                        </div>
                        <div className="shortcut-item">
                            <span className="sc-keys">Quizzes</span>
                            <span className="sc-desc">Review explanations after each question to deepen understanding</span>
                        </div>
                        <div className="shortcut-item">
                            <span className="sc-keys">Progress</span>
                            <span className="sc-desc">Check your dashboard regularly to see your learning stats</span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}
