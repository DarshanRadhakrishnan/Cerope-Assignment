import axios from 'axios'


const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000'


const api = axios.create({
baseURL: BASE,
headers: {
'Content-Type': 'application/json'
}
})


// Request interceptor to attach token if available
api.interceptors.request.use(cfg => {
const token = localStorage.getItem('token')
if (token) cfg.headers.Authorization = `Bearer ${token}`
return cfg
})


export default api