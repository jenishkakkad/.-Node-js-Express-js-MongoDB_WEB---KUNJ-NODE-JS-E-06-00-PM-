import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const User = () => {
    const [userData, setUserData] = useState(null)
    const navigate = useNavigate()
    const token = localStorage.getItem("token")

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}/user`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then((res) => setUserData(res.data.user))
            .catch((err) => {
                alert(err.response?.data?.message || "Session expired.")
                navigate("/")
            })
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("username")
        navigate("/")
    }

    return (
        <div style={{ padding: "2rem" }}>
            <h1>Welcome, {userData?.name} 👋</h1>
            <p>Email: {userData?.email}</p>
            <p>Role: {userData?.role}</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    )
}

export default User
