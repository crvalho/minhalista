"use client"

import { useState } from "react"

export function LoginScreen({ email, setEmail, password, setPassword, message, setMessage, onLogin, onRegister }) {
  const [isRegistering, setIsRegistering] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isRegistering) {
      const result = onRegister()
      if (result && result.success) {
        setIsRegistering(false)
      }
    } else {
      onLogin()
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f3f4f6",
        padding: "1rem",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "2rem",
          borderRadius: "0.5rem",
          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <h1
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "1.5rem",
          }}
        >
          My Shopping List
        </h1>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #d1d5db",
                borderRadius: "0.375rem",
                fontSize: "1rem",
              }}
              required
            />
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #d1d5db",
                borderRadius: "0.375rem",
                fontSize: "1rem",
              }}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              backgroundColor: "#3b82f6",
              color: "white",
              padding: "0.75rem",
              borderRadius: "0.375rem",
              border: "none",
              fontSize: "1rem",
              fontWeight: "500",
              cursor: "pointer",
              marginBottom: "1rem",
            }}
          >
            {isRegistering ? "Cadastrar" : "Entrar"}
          </button>
        </form>

        <button
          onClick={() => {
            setIsRegistering(!isRegistering)
            setMessage("")
          }}
          style={{
            width: "100%",
            backgroundColor: "transparent",
            color: "#6b7280",
            padding: "0.5rem",
            border: "none",
            fontSize: "0.875rem",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          {isRegistering ? "Já tem conta? Faça login" : "Não tem conta? Cadastre-se"}
        </button>

        {message && (
          <p
            style={{
              marginTop: "1rem",
              padding: "0.75rem",
              backgroundColor: message.includes("sucesso") ? "#dcfce7" : "#fef2f2",
              color: message.includes("sucesso") ? "#166534" : "#dc2626",
              borderRadius: "0.375rem",
              fontSize: "0.875rem",
              textAlign: "center",
            }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  )
}
