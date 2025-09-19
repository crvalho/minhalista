"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, LogOut } from "lucide-react"
import { useShoppingList } from "@/hooks/use-shopping-list"
import { AddItemForm } from "./add-item-form"
import { ShoppingItemComponent } from "./shopping-item"

interface ShoppingListScreenProps {
  onLogout: () => void
}

export function ShoppingListScreen({ onLogout }: ShoppingListScreenProps) {
  const {
    items,
    newItem,
    setNewItem,
    newQuantity,
    setNewQuantity,
    editingId,
    editText,
    setEditText,
    editQuantity,
    setEditQuantity,
    handleAddItem,
    handleToggleItem,
    handleRemoveItem,
    handleStartEdit,
    handleSaveEdit,
    handleCancelEdit,
  } = useShoppingList()

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 relative">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Minha Lista de Compras</h1>
          <p className="text-gray-600">Organize suas compras de forma simples e eficiente</p>
        </div>

        <AddItemForm
          newItem={newItem}
          setNewItem={setNewItem}
          newQuantity={newQuantity}
          setNewQuantity={setNewQuantity}
          onAddItem={handleAddItem}
        />

        <Card>
          <CardContent className="p-6">
            {items.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Sua lista está vazia. Adicione alguns itens!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {items.map((item) => (
                  <ShoppingItemComponent
                    key={item.id}
                    item={item}
                    isEditing={editingId === item.id}
                    editText={editText}
                    setEditText={setEditText}
                    editQuantity={editQuantity}
                    setEditQuantity={setEditQuantity}
                    onToggle={handleToggleItem}
                    onRemove={handleRemoveItem}
                    onStartEdit={handleStartEdit}
                    onSaveEdit={handleSaveEdit}
                    onCancelEdit={handleCancelEdit}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <Button onClick={onLogout} className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white shadow-lg">
        <LogOut className="w-4 h-4 mr-2" />
        Sair
      </Button>
    </div>
  )
}
