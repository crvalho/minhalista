"use client"

import { useState } from "react"

export function useShoppingList() {
  const [items, setItems] = useState([])
  const [newItem, setNewItem] = useState("")
  const [newQuantity, setNewQuantity] = useState(1)

  const addItem = () => {
    if (newItem.trim()) {
      const item = {
        id: Date.now(),
        name: newItem.trim(),
        quantity: newQuantity,
        completed: false,
      }
      setItems([...items, item])
      setNewItem("")
      setNewQuantity(1)
    }
  }

  const toggleItem = (id) => {
    setItems(items.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)))
  }

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const editItem = (id, newName, newQuantity) => {
    setItems(items.map((item) => (item.id === id ? { ...item, name: newName, quantity: newQuantity } : item)))
  }

  return {
    items,
    newItem,
    setNewItem,
    newQuantity,
    setNewQuantity,
    addItem,
    toggleItem,
    deleteItem,
    editItem,
  }
}
