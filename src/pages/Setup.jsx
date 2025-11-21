import React, { useState, useContext, useEffect } from 'react'
setForm(prev => ({ ...prev, name: user.name || '', bio: user.bio || '', avatarUrl: user.avatarUrl || '', preferences: user.preferences || {} }))
}
}, [user])


const handleChange = (e) => {
const { name, value } = e.target
if (name.startsWith('preferences.')) {
const key = name.split('.')[1]
setForm({ ...form, preferences: { ...form.preferences, [key]: value } })
} else setForm({ ...form, [name]: value })
}


const handleSubmit = async (e) => {
e.preventDefault()
setError('')
if (!form.name) { setError('Name is required'); return }


setSaving(true)
try {
const res = await api.post('/api/user/setup', form)
setUser(res.data.user)
navigate('/profile')
} catch (err) {
setError(err.response?.data?.message || 'Failed to save')
} finally { setSaving(false) }
}


return (
<div className="min-h-screen flex items-center justify-center px-4">
<div className="max-w-2xl w-full bg-white p-8 rounded-lg shadow">
<h2 className="text-2xl font-semibold mb-6">Profile setup</h2>
{error && <div className="text-sm text-red-600 mb-4">{error}</div>}
<form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
<input name="name" value={form.name} onChange={handleChange} placeholder="Full name" className="w-full border p-3 rounded" />
<input name="avatarUrl" value={form.avatarUrl} onChange={handleChange} placeholder="Avatar URL (optional)" className="w-full border p-3 rounded" />
<textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Short bio" className="w-full border p-3 rounded col-span-1 md:col-span-2" />
<input name="preferences.style" value={form.preferences.style || ''} onChange={handleChange} placeholder="Style preference" className="w-full border p-3 rounded" />


<div className="col-span-1 md:col-span-2 flex gap-2">
<button disabled={saving} className="bg-black text-white px-4 py-2 rounded">{saving ? 'Saving...' : 'Save & continue'}</button>
<button type="button" onClick={() => navigate('/profile')} className="px-4 py-2 border rounded">Skip</button>
</div>
</form>
</div>
</div>
)
}