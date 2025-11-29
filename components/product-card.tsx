"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/lib/store-context"
import { Button } from "@/components/ui/button"
import { Plus, Minus, Heart } from "lucide-react"

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  rating: number
  reviews: number
  inStock: boolean
  badge?: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, cartItems, updateCartQuantity, removeFromCart } = useStore()
  const [isWishlisted, setIsWishlisted] = useState(false)

  const cartItem = cartItems.find((item) => item.id === product.id)
  const quantity = cartItem?.quantity || 0

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      category: product.category,
    })
  }

  const handleIncrement = () => {
    updateCartQuantity(product.id, quantity + 1)
  }

  const handleDecrement = () => {
    updateCartQuantity(product.id, quantity - 1)
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow fade-in h-full flex flex-col">
      {/* Image Container */}
      <Link href={`/product/${product.id}`}>
        <div className="relative w-full aspect-square bg-gray-100 overflow-hidden group">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform"
          />

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-2 left-2 bg-primary text-white px-2 py-1 rounded text-xs font-semibold">
              {product.badge}
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow hover:bg-gray-100 transition-colors"
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
          </button>
        </div>
      </Link>

      {/* Content */}
      <div className="flex-1 p-3 flex flex-col">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-sm text-gray-800 hover:text-primary transition-colors truncate">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 my-1">
          <span className="text-xs bg-primary text-white px-1.5 py-0.5 rounded font-semibold">★ {product.rating}</span>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="font-bold text-primary text-lg">₹{product.price}</span>
          <span className="text-xs text-gray-500 line-through">₹{(product.price * 1.25).toFixed(0)}</span>
        </div>

        {/* Add to Cart Button */}
        <div className="mt-auto">
          {quantity === 0 ? (
            <Button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2 text-sm transition-all hover:shadow-md"
            >
              {product.inStock ? "Add" : "Out of Stock"}
            </Button>
          ) : (
            <div className="flex items-center justify-between border border-primary rounded-lg">
              <button
                onClick={handleDecrement}
                className="flex-1 py-1 text-primary hover:bg-primary/10 transition-colors"
              >
                <Minus className="w-4 h-4 mx-auto" />
              </button>
              <span className="flex-1 text-center font-semibold text-sm text-primary">{quantity}</span>
              <button
                onClick={handleIncrement}
                className="flex-1 py-1 text-primary hover:bg-primary/10 transition-colors"
              >
                <Plus className="w-4 h-4 mx-auto" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
