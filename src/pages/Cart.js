"use client"
import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import CartItem from "../components/CartItem"


const Cart = () => {
  const { cartItems, getCartTotal, clearCart } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto space-y-6">
          <div className="w-24 h-24 mx-auto bg-secondary rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-muted-foreground"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-foreground">Your cart is empty</h2>
          <p className="text-muted-foreground">Start shopping to add items to your cart</p>
          <Link
            to="/"
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-lg p-6">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
            <button
              onClick={clearCart}
              className="mt-6 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Clear cart
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-lg p-6 space-y-6 sticky top-20">
            <h2 className="text-xl font-bold text-foreground">Order Summary</h2>

            <div className="space-y-3">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{getCartTotal().toFixed(2)}FCFA</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between text-lg font-bold text-foreground">
                <span>Total</span>
                <span>{getCartTotal().toFixed(2)}FCFA</span>
              </div>
            </div>

            <button className="w-full bg-primary text-primary-foreground py-4 rounded-md font-semibold hover:opacity-90 transition-opacity">
              Proceed to Checkout
            </button>

            <Link
              to="/"
              className="block text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
