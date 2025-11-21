// src/pages/MyProfile.js
import React, { useContext, useState, useEffect } from 'react'
import api from '../utils/api'
import { AuthContext } from '../context/AuthContext'

export default function MyProfile() {
  const { user, setUser, logout } = useContext(AuthContext)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(null)
  const [loading, setLoading] = useState(!user)
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', bio: user.bio || '', avatarUrl: user.avatarUrl || '', preferences: user.preferences || {} })
      setLoading(false)
    } else {
      // fetch if not loaded
      api.get('/api/user/me').then(res => { setForm({ ...res.data.user }); setLoading(false) }).catch(() => setLoading(false))
    }
  }, [user])

  const handleChange = e => {
    const { name, value } = e.target
    if (name.startsWith('preferences.')) {
      const key = name.split('.')[1]
      setForm(prev => ({ ...prev, preferences: { ...prev.preferences, [key]: value } }))
    } else setForm(prev => ({ ...prev, [name]: value }))
  }

  const save = async () => {
    setError('')
    try {
      const res = await api.put('/api/user/me', form)
      setUser(res.data.user)
      setEditing(false)
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed')
    }
  }

  if (loading) return <div className="p-6">Loading...</div>

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white p-8 rounded-lg shadow">
        <div className="flex items-start gap-4">
          <img src={form.avatarUrl || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(form.name || 'User')} alt="avatar" className="h-20 w-20 rounded-full object-cover" />
          <div className="flex-1">
            {editing ? (
              <input name="name" value={form.name} onChange={handleChange} className="w-full border p-2 rounded mb-2" />
            ) : (
              <h2 className="text-2xl font-semibold">{form.name}</h2>
            )}
            <p className="text-sm text-gray-600">{form.email}</p>
          </div>
          <div className="flex flex-col gap-2">
            <button onClick={() => setEditing(v => !v)} className="px-3 py-1 border rounded">{editing ? 'Cancel' : 'Edit'}</button>
            <button onClick={logout} className="px-3 py-1 bg-red-600 text-white rounded">Logout</button>
          </div>
        </div>

        {error && <div className="text-sm text-red-600 mt-4">{error}</div>}

        <div className="mt-6">
          <label className="block text-sm font-medium">Bio</label>
          {editing ? (
            <textarea name="bio" value={form.bio} onChange={handleChange} className="w-full border p-2 rounded" />
          ) : (
            <p className="mt-2 text-gray-700">{form.bio || 'No bio yet'}</p>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Avatar URL</label>
            {editing ? (
              <input name="avatarUrl" value={form.avatarUrl} onChange={handleChange} className="w-full border p-2 rounded" />
            ) : null}
          </div>

          <div>
            <label className="block text-sm font-medium">Style</label>
            {editing ? (
              <input name="preferences.style" value={form.preferences?.style || ''} onChange={handleChange} className="w-full border p-2 rounded" />
            ) : (
              <p className="mt-2 text-gray-700">{form.preferences?.style || 'Not set'}</p>
            )}
          </div>
        </div>

        {editing && (
          <div className="mt-4 flex gap-2">
            <button onClick={save} className="px-4 py-2 bg-black text-white rounded">Save</button>
            <button onClick={() => setEditing(false)} className="px-4 py-2 border rounded">Cancel</button>
          </div>
        )}
      </div>
    </div>
  )
}
