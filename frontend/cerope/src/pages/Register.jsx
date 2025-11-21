import React, { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'


export default function Register() {
const { register } = useContext(AuthContext)
const navigate = useNavigate()


const [form, setForm] = useState({ name: '', email: '', password: '' })
const [error, setError] = useState('')
const [submitting, setSubmitting] = useState(false)


const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })


const handleSubmit = async (e) => {
e.preventDefault()
setError('')


if (!form.name || !form.email || form.password.length < 6) {
setError('Please fill fields. Password must be >= 6 chars')
return
}


setSubmitting(true)
try {
await register(form)
navigate('/setup')
} catch (err) {
setError(err.response?.data?.message || 'Registration failed')
} finally {
setSubmitting(false)
}
}


return (
<div className="min-h-screen flex items-center justify-center px-4">
<div className="max-w-md w-full bg-white p-8 rounded-lg shadow">
<h2 className="text-2xl font-semibold mb-6">Create an account</h2>
{error && <div className="text-sm text-red-600 mb-4">{error}</div>}
<form onSubmit={handleSubmit} className="space-y-4">
<input name="name" value={form.name} onChange={handleChange} placeholder="Full name" className="w-full border p-3 rounded" />
<input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" className="w-full border p-3 rounded" />
<input name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" className="w-full border p-3 rounded" />
<button disabled={submitting} className="w-full bg-black text-white p-3 rounded">{submitting ? 'Creating...' : 'Create account'}</button>
</form>
<p className="mt-4 text-sm">Already have an account? <Link to="/login" className="text-indigo-600">Sign in</Link></p>
</div>
</div>
)
}