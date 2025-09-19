"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, UserPlus, LogIn } from "lucide-react"

interface LoginScreenProps {
  email: string
  setEmail: (email: string) => void
  password: string
  setPassword: (password: string) => void
  message: string
  setMessage: (message: string) => void
  onLogin: () => void
  onRegister: () => void
}

export function LoginScreen({
  email,
  setEmail,
  password,
  setPassword,
  message,
  setMessage,
  onLogin,
  onRegister,
}: LoginScreenProps) {
  const [isRegistering, setIsRegistering] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            {isRegistering ? "Criar Conta" : "My Shopping List"}
          </CardTitle>
          <CardDescription>
            {isRegistering
              ? "Crie sua conta para começar a usar sua lista de compras"
              : "Entre com suas credenciais para acessar sua lista de compras"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {message && (
            <div
              className={`text-sm p-3 rounded-md ${
                message.includes("sucesso")
                  ? "bg-green-100 text-green-800 border border-green-200"
                  : "bg-red-100 text-red-800 border border-red-200"
              }`}
            >
              {message}
            </div>
          )}
          <div className="flex gap-2 pt-4">
            {isRegistering ? (
              <>
                <Button onClick={onRegister} className="flex-1 bg-green-600 hover:bg-green-700">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Criar Conta
                </Button>
                <Button
                  onClick={() => {
                    setIsRegistering(false)
                    setMessage("")
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  Voltar
                </Button>
              </>
            ) : (
              <>
                <Button onClick={onLogin} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  <LogIn className="w-4 h-4 mr-2" />
                  Entrar
                </Button>
                <Button
                  onClick={() => {
                    setIsRegistering(true)
                    setMessage("")
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Cadastrar
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
