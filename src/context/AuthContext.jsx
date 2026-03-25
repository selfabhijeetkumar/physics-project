import { createContext, useState, useContext } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('physicsverse_user')
        return saved ? JSON.parse(saved) : null
    })

    const login = (userData) => {
        const u = { ...userData, loginTime: Date.now() }
        setUser(u)
        localStorage.setItem('physicsverse_user', JSON.stringify(u))
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('physicsverse_user')
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
