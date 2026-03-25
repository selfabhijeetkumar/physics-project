import { createContext, useState, useContext, useEffect } from 'react'

const ProgressContext = createContext(null)

const initialProgress = {
    completedModules: [],
    quizScores: {},
    experimentsRun: 0,
    totalTimeMinutes: 0,
    streakDays: 1,
    xp: 0,
    level: 1,
    badges: [],
}

export function ProgressProvider({ children }) {
    const [progress, setProgress] = useState(() => {
        const saved = localStorage.getItem('physicsverse_progress')
        return saved ? JSON.parse(saved) : initialProgress
    })

    useEffect(() => {
        localStorage.setItem('physicsverse_progress', JSON.stringify(progress))
    }, [progress])

    const completeModule = (moduleId) => {
        setProgress(prev => {
            if (prev.completedModules.includes(moduleId)) return prev
            const newXp = prev.xp + 50
            const newLevel = Math.floor(newXp / 200) + 1
            return {
                ...prev,
                completedModules: [...prev.completedModules, moduleId],
                xp: newXp,
                level: newLevel,
            }
        })
    }

    const recordQuiz = (quizId, score) => {
        setProgress(prev => {
            const newXp = prev.xp + Math.round(score * 30)
            const newLevel = Math.floor(newXp / 200) + 1
            return {
                ...prev,
                quizScores: { ...prev.quizScores, [quizId]: score },
                xp: newXp,
                level: newLevel,
            }
        })
    }

    const recordExperiment = () => {
        setProgress(prev => ({
            ...prev,
            experimentsRun: prev.experimentsRun + 1,
            xp: prev.xp + 10,
            level: Math.floor((prev.xp + 10) / 200) + 1,
        }))
    }

    return (
        <ProgressContext.Provider value={{ progress, completeModule, recordQuiz, recordExperiment }}>
            {children}
        </ProgressContext.Provider>
    )
}

export const useProgress = () => useContext(ProgressContext)
