"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { StoreProvider } from "@/lib/store-context"
import { useStore } from "@/lib/store-context"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Trash2, ShoppingBag, Percent, Truck } from "lucide-react"

function CartContent() {
  const { cartItems, removeFromCart, updateCartQuantity } = useStore()
  const [couponCode, setCouponCode] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null)

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  const discount = appliedCoupon ? Math.floor(subtotal * (appliedCoupon.discount / 100)) : 0
  const deliveryCharge = subtotal > 0 ? (subtotal > 200 ? 0 : 40) : 0
  const total = subtotal - discount + deliveryCharge

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === "SAVE10") {
      setAppliedCoupon({ code: "SAVE10", discount: 10 })
    } else if (couponCode.toUpperCase() === "SAVE20") {
      setAppliedCoupon({ code: "SAVE20", discount: 20 })
    } else {
      alert("Invalid coupon code")
      setCouponCode("")
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">Add some products to get started!</p>
          <Link href="/">
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-3">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-6 space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`flex gap-4 pb-4 ${index < cartItems.length - 1 ? "border-b border-gray-200" : ""}`}
                >
                  {/* Product Image */}
                  <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <Link href={`/product/${item.id}`}>
                      <h3 className="font-semibold text-gray-800 hover:text-primary transition-colors">{item.name}</h3>
                    </Link>
                    <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-primary">₹{item.price}</span>
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                          −
                        </button>
                        <span className="px-4 py-1 font-semibold text-gray-800">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Price and Remove */}
                  <div className="flex flex-col items-end gap-2">
                    <span className="font-bold text-lg text-gray-800">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 h-fit sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
              </div>

              {appliedCoupon && (
                <div className="flex justify-between text-green-600">
                  <span>
                    {appliedCoupon.code} ({appliedCoupon.discount}%)
                  </span>
                  <span className="font-semibold">-₹{discount}</span>
                </div>
              )}

              <div className="flex justify-between text-gray-600">
                <span className="flex items-center gap-2">
                  <Truck className="w-4 h-4" />
                  Delivery
                </span>
                <span className="font-semibold">
                  {deliveryCharge === 0 ? <span className="text-green-600">FREE</span> : `₹${deliveryCharge}`}
                </span>
              </div>
            </div>

            {/* Coupon Input */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <Button
                  onClick={handleApplyCoupon}
                  variant="outline"
                  className="text-primary border-primary hover:bg-primary/10 px-3 py-2 text-sm bg-transparent"
                >
                  <Percent className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Try: SAVE10 or SAVE20</p>
            </div>

            {/* Total */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">Total Amount</span>
                <span className="text-2xl font-bold text-primary">₹{total.toLocaleString()}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <Link href="/checkout">
              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 text-lg transition-all hover:shadow-lg">
                Proceed to Checkout
              </Button>
            </Link>

            {/* Continue Shopping */}
            <Link href="/">
              <Button
                variant="outline"
                className="w-full mt-3 border-primary text-primary hover:bg-primary/10 font-semibold py-3 bg-transparent"
              >
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CartPage() {
  return (
    <StoreProvider>
      <CartContent />
    </StoreProvider>
  )
}
