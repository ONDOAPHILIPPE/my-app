"use client"
import { useCart } from "../context/CartContext"

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <div className="flex gap-4 py-6 border-b border-border">
      <div className="w-24 h-24 flex-shrink-0 bg-secondary rounded-md overflow-hidden">
        <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
      </div>

      <div className="flex-grow space-y-2">
        <div className="flex justify-between">
          <div>
            <h3 className="font-semibold text-foreground">{item.name}</h3>
            <p className="text-sm text-muted-foreground">{item.category}</p>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Remove item"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-8 h-8 rounded-md border border-border hover:bg-secondary transition-colors flex items-center justify-center"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="w-12 text-center font-medium">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-8 h-8 rounded-md border border-border hover:bg-secondary transition-colors flex items-center justify-center"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <p className="text-lg font-bold text-foreground">{(item.price * item.quantity).toFixed(2)}FCFA</p>
        </div>
      </div>
    </div>
  )
}

export default CartItem
