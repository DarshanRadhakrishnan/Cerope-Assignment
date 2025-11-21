import React, { createContext, useState, useEffect } from 'react'
import api from '../utils/api'


export const AuthContext = createContext()


export const AuthProvider = ({ children }) => {
const [user, setUser] = useState(null)
const [loading, setLoading] = useState(true)


// Try to load user from token on startup
useEffect(() => {
const token = localStorage.getItem('token')
if (!token) {
setLoading(false)
return
}


api.get('/api/user/me')
.then(res => setUser(res.data.user))
.catch(() => {
localStorage.removeItem('token')
setUser(null)
})
.finally(() => setLoading(false))
}, [])


const register = async (payload) => {
const res = await api.post('/api/auth/register', payload)
const { token, user } = res.data
localStorage.setItem('token', token)
setUser(user)
return res
}


const login = async (payload) => {
const res = await api.post('/api/auth/login', payload)
const { token, user } = res.data
localStorage.setItem('token', token)
setUser(user)
return res
}


const logout = () => {
localStorage.removeItem('token')
setUser(null)
}


const value = { user, loading, register, login, logout, setUser }


return (
<AuthContext.Provider value={value}>
{children}
</AuthContext.Provider>
)
}