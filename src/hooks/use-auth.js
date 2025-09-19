"use client"

import { useState } from "react"

export function useAuth() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [message, setMessage] = useState("")
  const [users, setUsers] = useState([])

  const handleLogin = () => {
    const user = users.find((u) => u.email === email && u.password === password)
    if (user) {
      setIsLoggedIn(true)
      setMessage("")
    } else {
      setMessage("Email ou senha incorretos!")
    }
  }

  const handleRegister = () => {
    if (!email || !password) {
      setMessage("Por favor, preencha todos os campos!")
      return
    }

    const userExists = users.find((u) => u.email === email)
    if (userExists) {
      setMessage("Este email já está cadastrado!")
      return
    }

    setUsers([...users, { email, password }])
    setMessage("Usuário cadastrado com sucesso! Faça login.")
    setEmail("")
    setPassword("")
    return { success: true }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setEmail("")
    setPassword("")
    setMessage("")
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    isLoggedIn,
    message,
    setMessage,
    handleLogin,
    handleRegister,
    handleLogout,
  }
}
