"use client"

import { useState } from "react"

export function ShoppingItem({ item, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(item.name)
  const [editQuantity, setEditQuantity] = useState(item.quantity)

  const handleSave = () => {
    if (editName.trim()) {
      onEdit(item.id, editName.trim(), editQuantity)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditName(item.name)
    setEditQuantity(item.quantity)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.75rem",
          backgroundColor: "white",
          borderRadius: "0.375rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        }}
      >
        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          style={{
            flex: "1",
            padding: "0.5rem",
            border: "1px solid #d1d5db",
            borderRadius: "0.25rem",
            fontSize: "0.875rem",
          }}
        />
        <input
          type="number"
          min="1"
          value={editQuantity}
          onChange={(e) => setEditQuantity(Number.parseInt(e.target.value) || 1)}
          style={{
            width: "60px",
            padding: "0.5rem",
            border: "1px solid #d1d5db",
            borderRadius: "0.25rem",
            fontSize: "0.875rem",
          }}
        />
        <button
          onClick={handleSave}
          style={{
            backgroundColor: "#10b981",
            color: "white",
            padding: "0.5rem",
            borderRadius: "0.25rem",
            border: "none",
            cursor: "pointer",
          }}
        >
          ✓
        </button>
        <button
          onClick={handleCancel}
          style={{
            backgroundColor: "#6b7280",
            color: "white",
            padding: "0.5rem",
            borderRadius: "0.25rem",
            border: "none",
            cursor: "pointer",
          }}
        >
          ✕
        </button>
      </div>
    )
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        padding: "0.75rem",
        backgroundColor: "white",
        borderRadius: "0.375rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        opacity: item.completed ? 0.6 : 1,
      }}
    >
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => onToggle(item.id)}
        style={{
          width: "1.25rem",
          height: "1.25rem",
          cursor: "pointer",
        }}
      />

      <div style={{ flex: "1" }}>
        <span
          style={{
            textDecoration: item.completed ? "line-through" : "none",
            color: item.completed ? "#6b7280" : "#111827",
            fontSize: "1rem",
          }}
        >
          {item.name}
        </span>
        <span
          style={{
            marginLeft: "0.5rem",
            backgroundColor: item.completed ? "#9ca3af" : "#3b82f6",
            color: "white",
            padding: "0.125rem 0.5rem",
            borderRadius: "9999px",
            fontSize: "0.75rem",
            fontWeight: "500",
          }}
        >
          {item.quantity}
        </span>
      </div>

      {!item.completed && (
        <button
          onClick={() => setIsEditing(true)}
          style={{
            backgroundColor: "#f59e0b",
            color: "white",
            padding: "0.5rem",
            borderRadius: "0.25rem",
            border: "none",
            cursor: "pointer",
            fontSize: "0.875rem",
          }}
        >
          ✏️
        </button>
      )}

      <button
        onClick={() => onDelete(item.id)}
        style={{
          backgroundColor: "#ef4444",
          color: "white",
          padding: "0.5rem",
          borderRadius: "0.25rem",
          border: "none",
          cursor: "pointer",
          fontSize: "0.875rem",
        }}
      >
        🗑️
      </button>
    </div>
  )
}
