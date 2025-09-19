"use client"

import { useShoppingList } from "../hooks/use-shopping-list"
import { AddItemForm } from "./add-item-form"
import { ShoppingItem } from "./shopping-item"

export function ShoppingListScreen({ onLogout }) {
  const { items, newItem, setNewItem, newQuantity, setNewQuantity, addItem, toggleItem, deleteItem, editItem } =
    useShoppingList()

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        padding: "1rem",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "1.875rem",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "2rem",
            color: "#111827",
          }}
        >
          Minha Lista de Compras
        </h1>

        <AddItemForm
          newItem={newItem}
          setNewItem={setNewItem}
          newQuantity={newQuantity}
          setNewQuantity={setNewQuantity}
          onAddItem={addItem}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          {items.map((item) => (
            <ShoppingItem key={item.id} item={item} onToggle={toggleItem} onDelete={deleteItem} onEdit={editItem} />
          ))}

          {items.length === 0 && (
            <p
              style={{
                textAlign: "center",
                color: "#6b7280",
                fontSize: "1rem",
                padding: "2rem",
              }}
            >
              Sua lista está vazia. Adicione alguns itens!
            </p>
          )}
        </div>
      </div>

      <button
        onClick={onLogout}
        style={{
          position: "fixed",
          bottom: "1rem",
          right: "1rem",
          backgroundColor: "#ef4444",
          color: "white",
          padding: "0.75rem 1rem",
          borderRadius: "0.375rem",
          border: "none",
          fontSize: "0.875rem",
          fontWeight: "500",
          cursor: "pointer",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        }}
      >
        Sair
      </button>
    </div>
  )
}
