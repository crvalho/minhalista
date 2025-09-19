"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

interface AddItemFormProps {
  newItem: string
  setNewItem: (item: string) => void
  newQuantity: number
  setNewQuantity: (quantity: number) => void
  onAddItem: () => void
}

export function AddItemForm({ newItem, setNewItem, newQuantity, setNewQuantity, onAddItem }: AddItemFormProps) {
  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="flex gap-2 mb-3">
          <Input
            placeholder="Adicionar novo item..."
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && onAddItem()}
            className="flex-1"
          />
          <div className="flex items-center gap-2">
            <Label htmlFor="quantity" className="text-sm font-medium whitespace-nowrap">
              Qtd:
            </Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={newQuantity}
              onChange={(e) => setNewQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
              className="w-20"
            />
          </div>
          <Button onClick={onAddItem} className="bg-green-600 hover:bg-green-700">
            Adicionar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
