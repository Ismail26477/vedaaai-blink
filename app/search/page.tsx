"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { StoreProvider } from "@/lib/store-context"
import { Navbar } from "@/components/navbar"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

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

function SearchContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [searchInput, setSearchInput] = useState(query)

  const searchResults = useMemo(() => {
    if (!searchInput.trim()) return []

    const lowerQuery = searchInput.toLowerCase()
    return allProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(lowerQuery) || product.category.toLowerCase().includes(lowerQuery),
    )
  }, [searchInput])

  const suggestions = useMemo(() => {
    if (!searchInput.trim() || searchInput.length < 2) return []

    const lowerQuery = searchInput.toLowerCase()
    const matchedProducts = allProducts.filter((p) => p.name.toLowerCase().startsWith(lowerQuery))
    return matchedProducts.slice(0, 5).map((p) => p.name)
  }, [searchInput])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Search Products</h1>

          {/* Search Bar */}
          <div className="relative mb-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search for products..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary"
                />
                <Search className="absolute right-3 top-3 w-5 h-5 text-gray-400" />

                {/* Suggestions Dropdown */}
                {suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 shadow-lg z-10">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => setSearchInput(suggestion)}
                        className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 transition-colors border-b border-gray-200 last:border-b-0"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-6">Search</Button>
            </div>
          </div>
        </div>

        {/* Results */}
        {searchInput.trim() ? (
          <>
            <div className="mb-6 text-gray-600">
              Found <span className="font-bold text-gray-800">{searchResults.length}</span> results for{" "}
              <span className="font-bold text-gray-800">"{searchInput}"</span>
            </div>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {searchResults.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">No results found</h2>
                <p className="text-gray-600 mb-6">We couldn't find any products matching "{searchInput}"</p>
                <Button
                  onClick={() => setSearchInput("")}
                  variant="outline"
                  className="text-primary border-primary hover:bg-primary/10"
                >
                  Clear Search
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Start searching</h2>
            <p className="text-gray-600">Enter a product name or category to find what you're looking for</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <StoreProvider>
      <SearchContent />
    </StoreProvider>
  )
}
