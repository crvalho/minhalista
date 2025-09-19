"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Edit2, Save, X } from "lucide-react"
import type { ShoppingItem } from "@/hooks/use-shopping-list"

interface ShoppingItemProps {
  item: ShoppingItem
  isEditing: boolean
  editText: string
  setEditText: (text: string) => void
  editQuantity: number
  setEditQuantity: (quantity: number) => void
  onToggle: (id: number) => void
  onRemove: (id: number) => void
  onStartEdit: (item: ShoppingItem) => void
  onSaveEdit: () => void
  onCancelEdit: () => void
}

export function ShoppingItemComponent({
  item,
  isEditing,
  editText,
  setEditText,
  editQuantity,
  setEditQuantity,
  onToggle,
  onRemove,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
}: ShoppingItemProps) {
  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 ${
        item.completed ? "bg-gray-50 border-gray-200 opacity-60" : "bg-white border-gray-200 hover:bg-gray-50"
      }`}
    >
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => onToggle(item.id)}
        className="w-5 h-5 text-green-600 rounded focus:ring-green-500 focus:ring-2"
        disabled={isEditing}
      />

      {isEditing ? (
        <>
          <div className="flex-1 flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Label className="text-xs font-medium whitespace-nowrap">Qtd:</Label>
              <Input
                type="number"
                min="1"
                value={editQuantity}
                onChange={(e) => setEditQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
                className="w-16 h-8 text-xs"
              />
            </div>
            <Input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && onSaveEdit()}
              className="flex-1 h-8"
              autoFocus
            />
          </div>
          <div className="flex gap-1">
            <Button onClick={onSaveEdit} size="sm" className="h-8 w-8 p-0 bg-green-600 hover:bg-green-700">
              <Save className="w-3 h-3" />
            </Button>
            <Button onClick={onCancelEdit} size="sm" variant="outline" className="h-8 w-8 p-0 bg-transparent">
              <X className="w-3 h-3" />
            </Button>
          </div>
        </>
      ) : (
        <>
          <span
            className={`flex-1 transition-all duration-200 ${
              item.completed ? "line-through text-gray-400" : "text-gray-900"
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-full transition-colors ${
                  item.completed ? "bg-gray-200 text-gray-500" : "bg-blue-100 text-blue-800"
                }`}
              >
                {item.quantity}x
              </span>
              {item.text}
            </span>
          </span>
          <div className="flex gap-1">
            <Button
              onClick={() => onStartEdit(item)}
              size="sm"
              variant="outline"
              className="h-8 w-8 p-0 opacity-70 hover:opacity-100"
              disabled={item.completed}
            >
              <Edit2 className="w-3 h-3" />
            </Button>
            <Button
              onClick={() => onRemove(item.id)}
              variant="destructive"
              size="sm"
              className="h-8 w-8 p-0 opacity-70 hover:opacity-100"
            >
              <X className="w-3 h-3" />
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
