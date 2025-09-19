"use client"

export function AddItemForm({ newItem, setNewItem, newQuantity, setNewQuantity, onAddItem }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onAddItem()
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1.5rem" }}>
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Adicionar item..."
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          style={{
            flex: "1",
            minWidth: "200px",
            padding: "0.75rem",
            border: "1px solid #d1d5db",
            borderRadius: "0.375rem",
            fontSize: "1rem",
          }}
        />
        <input
          type="number"
          min="1"
          value={newQuantity}
          onChange={(e) => setNewQuantity(Number.parseInt(e.target.value) || 1)}
          style={{
            width: "80px",
            padding: "0.75rem",
            border: "1px solid #d1d5db",
            borderRadius: "0.375rem",
            fontSize: "1rem",
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#10b981",
            color: "white",
            padding: "0.75rem 1.5rem",
            borderRadius: "0.375rem",
            border: "none",
            fontSize: "1rem",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Adicionar
        </button>
      </div>
    </form>
  )
}
