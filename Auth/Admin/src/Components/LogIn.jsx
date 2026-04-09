import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

const LogIn = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleLogIn = async () => {
        if (!email || !password) return alert("All fields are required.")
        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, { email, password })
            localStorage.setItem("token", res.data.token)
            localStorage.setItem("username", res.data.name)
            alert(res.data.message)
            navigate("/user")
        } catch (err) {
            alert(err.response?.data?.message || "Login failed.")
        }
    }

    return (
        <div className="auth-card">
            <div className="card">
                <h2>Log In</h2>
                <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} value={email} />
                <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} value={password} />
                <button onClick={handleLogIn}>Log In</button>
                <br />
                <Link to="/signup">Don't have an account? Sign Up</Link>
            </div>
        </div>
    )
}

export default LogIn
