"use client"

import { useState } from "react"
import { StoreProvider } from "@/lib/store-context"
import { Navbar } from "@/components/navbar"
import { ImageZoom } from "@/components/image-zoom"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { useStore } from "@/lib/store-context"
import { Heart, ShoppingCart, Truck, Shield, RotateCcw } from "lucide-react"
import { ChevronRight } from "lucide-react"

const allProducts = [
  {
    id: "1",
    name: "Fresh Tomatoes",
    price: 45,
    image: "/fresh-tomatoes.png",
    category: "Vegetables",
    rating: 4.5,
    reviews: 234,
    inStock: true,
    badge: "Fresh",
    images: ["/fresh-tomatoes.png", "/placeholder.svg?key=vcq7h"],
    description: "Fresh, juicy tomatoes picked at peak ripeness. Rich in lycopene and vitamin C.",
    weight: "500g",
  },
  {
    id: "2",
    name: "Organic Carrots",
    price: 60,
    image: "/organic-carrots.png",
    category: "Vegetables",
    rating: 4.8,
    reviews: 156,
    inStock: true,
    badge: "Organic",
    images: ["/organic-carrots.png", "/placeholder.svg?key=yddon"],
    description: "Certified organic carrots, sweet and crunchy. Great for salads and smoothies.",
    weight: "1kg",
  },
  {
    id: "3",
    name: "Red Apples",
    price: 120,
    image: "/red-apples.png",
    category: "Fruits",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    images: ["/red-apples.png", "/placeholder.svg?key=u0ick"],
    description: "Crisp and sweet red apples. Perfect for snacking or cooking.",
    weight: "1kg",
  },
  {
    id: "4",
    name: "Bananas (Bunch)",
    price: 40,
    image: "/bananas-bunch.jpg",
    category: "Fruits",
    rating: 4.3,
    reviews: 201,
    inStock: true,
    images: ["/bananas-bunch.jpg", "/placeholder.svg?key=v3cwc"],
    description: "Fresh, naturally ripened bananas. Rich in potassium.",
    weight: "12 pieces",
  },
  {
    id: "5",
    name: "Full Cream Milk",
    price: 65,
    image: "/milk-carton.png",
    category: "Dairy",
    rating: 4.7,
    reviews: 345,
    inStock: true,
    images: ["/milk-carton.png", "/placeholder.svg?key=gex7i"],
    description: "Pure, pasteurized full cream milk. Rich in calcium and proteins.",
    weight: "1L",
  },
  {
    id: "6",
    name: "Cheddar Cheese",
    price: 280,
    image: "/cheese-block.png",
    category: "Dairy",
    rating: 4.4,
    reviews: 78,
    inStock: true,
    images: ["/cheese-block.png", "/placeholder.svg?key=lkwku"],
    description: "Aged cheddar cheese with a sharp taste. Perfect for melting.",
    weight: "200g",
  },
  {
    id: "7",
    name: "Whole Wheat Bread",
    price: 35,
    image: "/rustic-bread-loaf.png",
    category: "Bakery",
    rating: 4.5,
    reviews: 112,
    inStock: true,
    images: ["/rustic-bread-loaf.png", "/placeholder.svg?key=n4ohf"],
    description: "Freshly baked whole wheat bread. Nutritious and delicious.",
    weight: "400g",
  },
  {
    id: "8",
    name: "Croissants",
    price: 90,
    image: "/croissants-pastry.jpg",
    category: "Bakery",
    rating: 4.2,
    reviews: 56,
    inStock: true,
    images: ["/croissants-pastry.jpg", "/placeholder.svg?key=wwqp4"],
    description: "Buttery, flaky croissants. Fresh from the oven.",
    weight: "3 pieces",
  },
  {
    id: "9",
    name: "Potato Chips",
    price: 30,
    image: "/potato-chips-pack.jpg",
    category: "Snacks",
    rating: 4.1,
    reviews: 234,
    inStock: true,
    badge: "Best Seller",
    images: ["/potato-chips-pack.jpg", "/placeholder.svg?key=4mgxe"],
    description: "Crispy potato chips with light salt. Perfect snack.",
    weight: "150g",
  },
  {
    id: "10",
    name: "Mixed Nuts",
    price: 250,
    image: "/mixed-nuts.png",
    category: "Snacks",
    rating: 4.6,
    reviews: 145,
    inStock: true,
    images: ["/mixed-nuts.png", "/placeholder.svg?key=5t29s"],
    description: "Healthy mix of almonds, cashews, and walnuts. Premium quality.",
    weight: "500g",
  },
]

function ProductDetailsContent({ params }: { params: { id: string } }) {
  const productId = params.id
  const product = allProducts.find((p) => p.id === productId)
  const { addToCart, cartItems, updateCartQuantity, removeFromCart } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const cartItem = cartItems.find((item) => item.id === productId)
  const inCart = cartItem ? cartItem.quantity : 0

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-gray-800">Product not found</h1>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      image: product.image,
      category: product.category,
    })
  }

  const relatedProducts = allProducts.filter((p) => p.category === product.category && p.id !== product.id)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3 sticky top-16 z-30">
        <div className="container mx-auto px-4 text-sm text-gray-600">
          <span className="cursor-pointer hover:text-primary">Home</span>
          <ChevronRight className="w-4 h-4 inline mx-1" />
          <span className="cursor-pointer hover:text-primary">{product.category}</span>
          <ChevronRight className="w-4 h-4 inline mx-1" />
          <span className="text-gray-800 font-semibold">{product.name}</span>
        </div>
      </div>

      {/* Product Details */}
      <div className="bg-white py-8 mb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Image Section */}
            <div>
              <ImageZoom images={product.images} alt={product.name} />
            </div>

            {/* Details Section */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <Heart className={`w-6 h-6 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
                  </button>
                </div>

                {/* Badge */}
                {product.badge && (
                  <span className="inline-block bg-primary text-white px-3 py-1 rounded text-sm font-semibold mb-3">
                    {product.badge}
                  </span>
                )}

                {/* Rating */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-primary">★ {product.rating}</span>
                    <span className="text-gray-600">({product.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="border-b border-gray-200 pb-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-4xl font-bold text-primary">₹{product.price}</span>
                  <span className="text-lg text-gray-500 line-through">₹{(product.price * 1.25).toFixed(0)}</span>
                  <span className="text-lg font-semibold text-green-600">20% off</span>
                </div>
                <p className="text-sm text-gray-600">Weight: {product.weight}</p>
              </div>

              {/* Description */}
              <div className="border-b border-gray-200 pb-6">
                <h3 className="font-semibold text-gray-800 mb-2">About this product</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              {/* Quantity Selection */}
              <div className="border-b border-gray-200 pb-6">
                <label className="block font-semibold text-gray-800 mb-3">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      −
                    </button>
                    <span className="px-6 py-2 font-semibold text-gray-800">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-sm text-gray-600">Total: ₹{(product.price * quantity).toLocaleString()}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-3 text-lg transition-all hover:shadow-lg"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-2 border-primary text-primary hover:bg-primary/10 font-bold py-3 text-lg bg-transparent"
                >
                  Buy Now
                </Button>
              </div>

              {/* Info Cards */}
              <div className="grid grid-cols-3 gap-4">
                <div className="border border-gray-200 rounded-lg p-4 text-center">
                  <Truck className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-800">10 min Delivery</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 text-center">
                  <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-800">Secure Checkout</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 text-center">
                  <RotateCcw className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-800">Easy Returns</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="bg-white py-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {relatedProducts.slice(0, 6).map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <StoreProvider>
      <ProductDetailsContent params={params} />
    </StoreProvider>
  )
}
