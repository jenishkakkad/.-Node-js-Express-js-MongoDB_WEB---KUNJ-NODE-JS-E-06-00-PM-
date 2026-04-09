import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

const SignUp = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleSignUp = async () => {
        if (!name || !email || !password) return alert("All fields are required.")
        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/signup`, { name, email, password })
            alert(res.data.message)
            navigate("/")
        } catch (err) {
            alert(err.response?.data?.message || "Signup failed.")
        }
        setName(""); setEmail(""); setPassword("")
    }

    return (
        <div className="auth-card">
            <div className="card">
                <h2>Create Account</h2>
                <input type="text" placeholder="Name" onChange={(e) => setName(e.target.value)} value={name} />
                <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} value={email} />
                <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} value={password} />
                <br />
                <button onClick={handleSignUp}>Sign Up</button>
                <br />
                <Link to="/">Already have an account? Log In</Link>
            </div>
        </div>
    )
}

export default SignUp
