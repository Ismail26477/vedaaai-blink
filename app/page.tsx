"use client"

import { useState, useEffect } from "react"
import { StoreProvider } from "@/lib/store-context"
import { Navbar } from "@/components/navbar"
import { CategorySlider } from "@/components/category-slider"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"

// Dummy products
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
  },
  {
    id: "11",
    name: "Orange Juice",
    price: 55,
    image: "/orange-juice-bottle.jpg",
    category: "Beverages",
    rating: 4.4,
    reviews: 89,
    inStock: true,
  },
  {
    id: "12",
    name: "Coffee Beans",
    price: 320,
    image: "/pile-of-coffee-beans.png",
    category: "Beverages",
    rating: 4.7,
    reviews: 123,
    inStock: true,
  },
]

function HomeContent() {
  const [displayedProducts, setDisplayedProducts] = useState(allProducts)
  const [bannerIndex, setBannerIndex] = useState(0)

  const banners = [
    { id: 1, title: "Fresh Vegetables", color: "bg-green-50", emoji: "🥬" },
    { id: 2, title: "Organic Fruits", color: "bg-red-50", emoji: "🍎" },
    { id: 3, title: "Dairy Products", color: "bg-blue-50", emoji: "🥛" },
  ]

  // Auto-rotate banner
  useEffect(() => {
    const interval = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Banner Slider */}
      <div className="bg-white">
        <div className="container mx-auto px-4 py-8">
          <div
            className={`${banners[bannerIndex].color} rounded-lg p-8 text-center transition-all duration-500 fade-in`}
          >
            <div className="text-6xl mb-4">{banners[bannerIndex].emoji}</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{banners[bannerIndex].title}</h1>
            <p className="text-gray-600 mb-4">Fresh, organic, and delivered to your doorstep in 10 minutes!</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold">Shop Now</Button>
          </div>
        </div>
      </div>

      {/* Category Slider */}
      <CategorySlider />

      {/* Featured Section */}
      <div className="bg-white py-8 my-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Featured Products</h2>
            <Button variant="outline" className="text-primary border-primary hover:bg-primary/10 bg-transparent">
              View All
            </Button>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {displayedProducts.slice(0, 12).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">About vedaaai</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Press
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Shop</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Categories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Best Sellers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Offers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Help</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 vedaaai. All rights reserved. Fast grocery delivery in minutes.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function Home() {
  return (
    <StoreProvider>
      <HomeContent />
    </StoreProvider>
  )
}
