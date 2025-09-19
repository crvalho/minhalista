"use client"

import { useState } from "react"

export interface ShoppingItem {
  id: number
  text: string
  quantity: number
  completed: boolean
}

export function useShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>([])
  const [newItem, setNewItem] = useState("")
  const [newQuantity, setNewQuantity] = useState(1)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editText, setEditText] = useState("")
  const [editQuantity, setEditQuantity] = useState(1)

  const handleAddItem = () => {
    if (newItem.trim()) {
      setItems([
        ...items,
        {
          id: Date.now(),
          text: newItem.trim(),
          quantity: newQuantity,
          completed: false,
        },
      ])
      setNewItem("")
      setNewQuantity(1)
    }
  }

  const handleToggleItem = (id: number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)))
  }

  const handleRemoveItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const handleStartEdit = (item: ShoppingItem) => {
    setEditingId(item.id)
    setEditText(item.text)
    setEditQuantity(item.quantity)
  }

  const handleSaveEdit = () => {
    if (editText.trim()) {
      setItems(
        items.map((item) =>
          item.id === editingId ? { ...item, text: editText.trim(), quantity: editQuantity } : item,
        ),
      )
      setEditingId(null)
      setEditText("")
      setEditQuantity(1)
    }
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditText("")
    setEditQuantity(1)
  }

  return {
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
  }
}
