"use client"

import { useAuth } from "@/hooks/use-auth"
import { LoginScreen } from "@/components/login-screen"
import { ShoppingListScreen } from "@/components/shopping-list-screen"

export default function ShoppingListApp() {
  const {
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
  } = useAuth()

  if (isLoggedIn) {
    return <ShoppingListScreen onLogout={handleLogout} />
  }

  return (
    <LoginScreen
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      message={message}
      setMessage={setMessage}
      onLogin={handleLogin}
      onRegister={handleRegister}
    />
  )
}
