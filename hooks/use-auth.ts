"use client"

import { useState } from "react"

export function useAuth() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [message, setMessage] = useState("")

  const handleLogin = () => {
    if (email && password) {
      setMessage("Login realizado com sucesso!")
      setTimeout(() => {
        setIsLoggedIn(true)
      }, 1000)
    } else {
      setMessage("Por favor, preencha todos os campos.")
    }
  }

  const handleRegister = () => {
    if (email && password) {
      setMessage("Cadastro realizado com sucesso! Fazendo login...")
      setTimeout(() => {
        setIsLoggedIn(true)
      }, 1500)
    } else {
      setMessage("Por favor, preencha todos os campos.")
    }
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
