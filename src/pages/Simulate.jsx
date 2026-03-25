import { useState, useRef, useEffect, useCallback } from 'react'
import { experiments } from '../data/physicsData'
import { useProgress } from '../context/ProgressContext'
import './Simulate.css'

function SimulationCanvas({ experiment, variables }) {
    const canvasRef = useRef(null)
    const animRef = useRef(null)
    const timeRef = useRef(0)

    const draw = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        const W = canvas.width
        const H = canvas.height
        timeRef.current += 0.016

        ctx.fillStyle = 'rgba(10, 10, 26, 0.15)'
        ctx.fillRect(0, 0, W, H)

        const t = timeRef.current

        if (experiment.id === 'projectile') {
            const rad = (variables.angle * Math.PI) / 180
            const v = variables.velocity
            const g = variables.gravity
            const totalTime = (2 * v * Math.sin(rad)) / g

            // Ground line
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)'
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(40, H - 40)
            ctx.lineTo(W - 20, H - 40)
            ctx.stroke()

            // Trajectory
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.5)'
            ctx.lineWidth = 2
            ctx.beginPath()
            const scaleX = (W - 80) / Math.max((v * v * Math.sin(2 * rad)) / g, 1)
            const scaleY = (H - 100) / Math.max((v * v * Math.sin(rad) * Math.sin(rad)) / (2 * g), 1)
            for (let i = 0; i <= 100; i++) {
                const tStep = (i / 100) * totalTime
                const x = 40 + v * Math.cos(rad) * tStep * scaleX
                const y = H - 40 - (v * Math.sin(rad) * tStep - 0.5 * g * tStep * tStep) * scaleY
                if (i === 0) ctx.moveTo(x, y)
                else ctx.lineTo(x, y)
            }
            ctx.stroke()

            // Animated ball
            const animT = (t % (totalTime + 1))
            if (animT <= totalTime) {
                const bx = 40 + v * Math.cos(rad) * animT * scaleX
                const by = H - 40 - (v * Math.sin(rad) * animT - 0.5 * g * animT * animT) * scaleY
                ctx.beginPath()
                ctx.arc(bx, by, 6, 0, Math.PI * 2)
                ctx.fillStyle = '#6366f1'
                ctx.fill()
                ctx.shadowColor = '#6366f1'
                ctx.shadowBlur = 15
                ctx.fill()
                ctx.shadowBlur = 0
            }
        }

        else if (experiment.id === 'pendulum') {
            const L = variables.length
            const amp = variables.amplitude * Math.PI / 180
            const period = 2 * Math.PI * Math.sqrt(L / variables.gravity)
            const angle = amp * Math.cos(2 * Math.PI * t / period)

            const pivotX = W / 2
            const pivotY = 60
            const stringLen = Math.min(L * 80, H - 120)
            const bobX = pivotX + stringLen * Math.sin(angle)
            const bobY = pivotY + stringLen * Math.cos(angle)

            // Pivot
            ctx.fillStyle = '#64748b'
            ctx.fillRect(pivotX - 30, pivotY - 5, 60, 5)

            // String
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.6)'
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.moveTo(pivotX, pivotY)
            ctx.lineTo(bobX, bobY)
            ctx.stroke()

            // Trail
            ctx.strokeStyle = 'rgba(6, 182, 212, 0.15)'
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.arc(pivotX, pivotY, stringLen, Math.PI / 2 - amp, Math.PI / 2 + amp)
            ctx.stroke()

            // Bob
            ctx.beginPath()
            ctx.arc(bobX, bobY, 14, 0, Math.PI * 2)
            ctx.fillStyle = '#06b6d4'
            ctx.fill()
            ctx.shadowColor = '#06b6d4'
            ctx.shadowBlur = 20
            ctx.fill()
            ctx.shadowBlur = 0
        }

        else if (experiment.id === 'ohms-law') {
            const V = variables.voltage
            const R = variables.resistance
            const I = V / R

            // Battery
            ctx.strokeStyle = '#f59e0b'
            ctx.lineWidth = 2
            ctx.strokeRect(50, H / 2 - 30, 40, 60)
            ctx.fillStyle = '#f59e0b'
            ctx.font = '12px Inter'
            ctx.fillText(V + 'V', 55, H / 2 + 50)

            // Wires
            ctx.strokeStyle = `rgba(245, 158, 11, ${Math.min(I / 3, 1)})`
            ctx.lineWidth = Math.max(1, I * 2)
            ctx.beginPath()
            ctx.moveTo(90, H / 2)
            ctx.lineTo(W / 2 - 30, H / 2)
            ctx.stroke()
            ctx.beginPath()
            ctx.moveTo(W / 2 + 30, H / 2)
            ctx.lineTo(W - 50, H / 2)
            ctx.lineTo(W - 50, H / 2 - 80)
            ctx.lineTo(50, H / 2 - 80)
            ctx.lineTo(50, H / 2 - 30)
            ctx.stroke()

            // Resistor
            ctx.strokeStyle = '#94a3b8'
            ctx.lineWidth = 2
            ctx.strokeRect(W / 2 - 30, H / 2 - 15, 60, 30)
            ctx.fillStyle = '#94a3b8'
            ctx.fillText(R + 'Ω', W / 2 - 10, H / 2 + 35)

            // Animated electrons
            const numElectrons = Math.ceil(I * 3)
            for (let i = 0; i < numElectrons; i++) {
                const pos = ((t * I * 30 + i * (300 / numElectrons)) % 300) / 300
                let ex, ey
                if (pos < 0.4) {
                    ex = 90 + pos / 0.4 * (W - 140)
                    ey = H / 2
                } else if (pos < 0.6) {
                    ex = W - 50
                    ey = H / 2 - (pos - 0.4) / 0.2 * 80
                } else {
                    ex = W - 50 - (pos - 0.6) / 0.4 * (W - 100)
                    ey = H / 2 - 80
                }
                ctx.beginPath()
                ctx.arc(ex, ey, 3, 0, Math.PI * 2)
                ctx.fillStyle = '#f59e0b'
                ctx.shadowColor = '#f59e0b'
                ctx.shadowBlur = 8
                ctx.fill()
                ctx.shadowBlur = 0
            }
        }

        else if (experiment.id === 'wave-sim') {
            const f1 = variables.freq1
            const a1 = variables.amp1
            const f2 = variables.freq2
            const a2 = variables.amp2

            const drawWave = (fn, color, yOff) => {
                ctx.strokeStyle = color
                ctx.lineWidth = 2
                ctx.beginPath()
                for (let x = 0; x < W; x++) {
                    const y = yOff + fn(x / 40 - t * 3) * 40
                    if (x === 0) ctx.moveTo(x, y)
                    else ctx.lineTo(x, y)
                }
                ctx.stroke()
            }

            // Wave 1
            drawWave((x) => a1 * Math.sin(f1 * x), 'rgba(139, 92, 246, 0.6)', H * 0.25)
            ctx.fillStyle = 'rgba(139, 92, 246, 0.8)'
            ctx.font = '12px Inter'
            ctx.fillText('Wave 1', 10, H * 0.25 - 50)

            // Wave 2
            drawWave((x) => a2 * Math.sin(f2 * x), 'rgba(6, 182, 212, 0.6)', H * 0.5)
            ctx.fillStyle = 'rgba(6, 182, 212, 0.8)'
            ctx.fillText('Wave 2', 10, H * 0.5 - 50)

            // Combined
            drawWave((x) => a1 * Math.sin(f1 * x) + a2 * Math.sin(f2 * x), '#f43f5e', H * 0.75)
            ctx.fillStyle = '#f43f5e'
            ctx.fillText('Combined', 10, H * 0.75 - 60)
        }

        else if (experiment.id === 'gas-law') {
            const P = variables.pressure
            const V = variables.volume
            const R = 0.0821
            const T = (P * V) / (variables.moles * R)
            const speedFactor = T / 273

            // Container
            const containerW = Math.min(V * 8, W - 80)
            const cx = (W - containerW) / 2
            const cy = 40
            const ch = H - 80
            ctx.strokeStyle = 'rgba(244, 63, 94, 0.4)'
            ctx.lineWidth = 2
            ctx.strokeRect(cx, cy, containerW, ch)

            // Particles
            const numParticles = Math.ceil(variables.moles * 15)
            for (let i = 0; i < numParticles; i++) {
                const px = cx + 10 + ((Math.sin(t * speedFactor * (i + 1) * 0.5 + i * 7) + 1) / 2) * (containerW - 20)
                const py = cy + 10 + ((Math.cos(t * speedFactor * (i + 1) * 0.7 + i * 3) + 1) / 2) * (ch - 20)
                ctx.beginPath()
                ctx.arc(px, py, 4, 0, Math.PI * 2)
                ctx.fillStyle = `hsl(${(T / 5) % 360}, 80%, 60%)`
                ctx.shadowColor = ctx.fillStyle
                ctx.shadowBlur = 8
                ctx.fill()
                ctx.shadowBlur = 0
            }

            ctx.fillStyle = 'rgba(244, 63, 94, 0.7)'
            ctx.font = '13px Inter'
            ctx.fillText(`T = ${T.toFixed(0)} K`, cx + 10, cy + 25)
        }

        else if (experiment.id === 'time-dilation') {
            const beta = variables.speed / 100
            const gamma = 1 / Math.sqrt(1 - beta * beta)

            // Stationary clock
            const cx1 = W * 0.3
            const cy1 = H / 2
            ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)'
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.arc(cx1, cy1, 50, 0, Math.PI * 2)
            ctx.stroke()
            const a1 = t * 2
            ctx.strokeStyle = '#10b981'
            ctx.lineWidth = 3
            ctx.beginPath()
            ctx.moveTo(cx1, cy1)
            ctx.lineTo(cx1 + 35 * Math.sin(a1), cy1 - 35 * Math.cos(a1))
            ctx.stroke()
            ctx.fillStyle = '#10b981'
            ctx.font = '14px Inter'
            ctx.textAlign = 'center'
            ctx.fillText('Stationary', cx1, cy1 + 75)
            ctx.fillText(`t = ${(t % 60).toFixed(1)}s`, cx1, cy1 + 92)

            // Moving clock
            const cx2 = W * 0.7
            const a2 = t * 2 / gamma
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.4)'
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.arc(cx2, cy1, 50, 0, Math.PI * 2)
            ctx.stroke()
            ctx.strokeStyle = '#6366f1'
            ctx.lineWidth = 3
            ctx.beginPath()
            ctx.moveTo(cx2, cy1)
            ctx.lineTo(cx2 + 35 * Math.sin(a2), cy1 - 35 * Math.cos(a2))
            ctx.stroke()
            ctx.fillStyle = '#6366f1'
            ctx.fillText(`Moving (${variables.speed}% c)`, cx2, cy1 + 75)
            ctx.fillText(`t' = ${(t / gamma % 60).toFixed(1)}s`, cx2, cy1 + 92)
            ctx.textAlign = 'left'

            // Gamma display
            ctx.fillStyle = 'rgba(165, 180, 252, 0.8)'
            ctx.font = '16px Georgia'
            ctx.textAlign = 'center'
            ctx.fillText(`γ = ${gamma.toFixed(3)}`, W / 2, 40)
            ctx.textAlign = 'left'
        }

        animRef.current = requestAnimationFrame(draw)
    }, [experiment, variables])

    useEffect(() => {
        const canvas = canvasRef.current
        canvas.width = canvas.offsetWidth * window.devicePixelRatio
        canvas.height = canvas.offsetHeight * window.devicePixelRatio
        const ctx = canvas.getContext('2d')
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
        canvas.width = canvas.offsetWidth
        canvas.height = canvas.offsetHeight
        timeRef.current = 0

        animRef.current = requestAnimationFrame(draw)
        return () => cancelAnimationFrame(animRef.current)
    }, [draw])

    return <canvas ref={canvasRef} className="sim-canvas" id="simulation-canvas" />
}

export default function Simulate() {
    const [selectedExp, setSelectedExp] = useState(null)
    const [variables, setVariables] = useState({})
    const { recordExperiment } = useProgress()

    const selectExperiment = (exp) => {
        const defaults = {}
        exp.variables.forEach(v => { defaults[v.name] = v.default })
        setVariables(defaults)
        setSelectedExp(exp)
        recordExperiment()
    }

    const updateVariable = (name, value) => {
        setVariables(prev => ({ ...prev, [name]: parseFloat(value) }))
    }

    const results = selectedExp ? selectedExp.calculate(variables) : null

    return (
        <div className="simulate-page page-enter" id="simulate-page">
            <div className="container">
                <div className="sim-header animate-fade-in-up">
                    <h1 className="section-title gradient-text">Simulations Lab</h1>
                    <p className="section-subtitle">Adjust variables and see physics in action. Each experiment is interactive — play, explore, and discover!</p>
                </div>

                {!selectedExp ? (
                    <div className="sim-grid">
                        {experiments.map((exp, i) => (
                            <button
                                key={exp.id}
                                className={`sim-card glass-card animate-fade-in-up animate-delay-${(i % 5) + 1}`}
                                onClick={() => selectExperiment(exp)}
                                style={{ '--card-accent': exp.color }}
                                id={`sim-${exp.id}`}
                            >
                                <div className="tooltip-wrapper">
                                    <span className="sim-card-icon">{exp.icon}</span>
                                    <span className="tooltip-text">{exp.tooltip}</span>
                                </div>
                                <h3 className="sim-card-title">{exp.title}</h3>
                                <p className="sim-card-desc">{exp.description}</p>
                                <span className="sim-card-cta" style={{ color: exp.color }}>Launch Experiment →</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="sim-active animate-fade-in-up">
                        <button className="back-link" onClick={() => setSelectedExp(null)} id="back-to-sims">
                            ← All Experiments
                        </button>

                        <div className="sim-active-header" style={{ '--card-accent': selectedExp.color }}>
                            <span className="sim-active-icon">{selectedExp.icon}</span>
                            <div>
                                <h2 className="sim-active-title">{selectedExp.title}</h2>
                                <p className="sim-active-desc">{selectedExp.description}</p>
                            </div>
                            <div className="tooltip-wrapper" style={{ marginLeft: 'auto' }}>
                                <span className="sim-help-badge" style={{ background: selectedExp.color }}>💡 Tip</span>
                                <span className="tooltip-text" style={{ maxWidth: '300px', whiteSpace: 'normal' }}>{selectedExp.tooltip}</span>
                            </div>
                        </div>

                        <div className="sim-workspace">
                            {/* Canvas */}
                            <div className="sim-canvas-wrapper glass-card">
                                <SimulationCanvas experiment={selectedExp} variables={variables} />
                            </div>

                            {/* Controls */}
                            <div className="sim-controls glass-card" id="sim-controls">
                                <h3 className="sim-controls-title">Variables</h3>
                                {selectedExp.variables.map(v => (
                                    <div key={v.name} className="sim-slider-group">
                                        <div className="slider-header">
                                            <label className="slider-label">{v.label}</label>
                                            <span className="slider-value" style={{ color: selectedExp.color }}>
                                                {variables[v.name]}
                                            </span>
                                        </div>
                                        <input
                                            type="range"
                                            min={v.min}
                                            max={v.max}
                                            step={v.step}
                                            value={variables[v.name]}
                                            onChange={(e) => updateVariable(v.name, e.target.value)}
                                            className="sim-slider"
                                            style={{ '--slider-color': selectedExp.color }}
                                            id={`slider-${v.name}`}
                                        />
                                        <div className="slider-range">
                                            <span>{v.min}</span>
                                            <span>{v.max}</span>
                                        </div>
                                    </div>
                                ))}

                                {/* Results */}
                                {results && (
                                    <div className="sim-results" id="sim-results">
                                        <h3 className="sim-results-title">Results</h3>
                                        {Object.entries(results).map(([key, val]) => (
                                            <div key={key} className="sim-result-row">
                                                <span className="result-key">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                                <span className="result-val" style={{ color: selectedExp.color }}>{val}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
