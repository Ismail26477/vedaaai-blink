"use client"

import { useState, useMemo } from "react"
import { StoreProvider } from "@/lib/store-context"
import { Navbar } from "@/components/navbar"
import { ProductCard } from "@/components/product-card"
import { FilterSidebar, type FilterOptions } from "@/components/filter-sidebar"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

const categoryMap: { [key: string]: string } = {
  "1": "Vegetables",
  "2": "Fruits",
  "3": "Dairy",
  "4": "Bakery",
  "5": "Snacks",
  "6": "Beverages",
  "7": "Frozen",
  "8": "Household",
}

// Dummy products for each category
const productsByCategory: { [key: string]: any[] } = {
  "1": [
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
      id: "101",
      name: "Green Capsicum",
      price: 60,
      image: "/placeholder.svg?key=abc1",
      category: "Vegetables",
      rating: 4.3,
      reviews: 89,
      inStock: true,
    },
    {
      id: "102",
      name: "Onions",
      price: 30,
      image: "/placeholder.svg?key=abc2",
      category: "Vegetables",
      rating: 4.1,
      reviews: 156,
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
      badge: "Organic",
    },
    {
      id: "103",
      name: "Potatoes",
      price: 35,
      image: "/placeholder.svg?key=abc3",
      category: "Vegetables",
      rating: 4.2,
      reviews: 201,
      inStock: true,
    },
    {
      id: "104",
      name: "Broccoli",
      price: 80,
      image: "/placeholder.svg?key=abc4",
      category: "Vegetables",
      rating: 4.6,
      reviews: 78,
      inStock: true,
    },
  ],
  "2": [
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
      id: "201",
      name: "Oranges",
      price: 70,
      image: "/placeholder.svg?key=abc5",
      category: "Fruits",
      rating: 4.4,
      reviews: 145,
      inStock: true,
    },
    {
      id: "202",
      name: "Grapes",
      price: 100,
      image: "/placeholder.svg?key=abc6",
      category: "Fruits",
      rating: 4.5,
      reviews: 112,
      inStock: true,
    },
    {
      id: "203",
      name: "Mango",
      price: 80,
      image: "/placeholder.svg?key=abc7",
      category: "Fruits",
      rating: 4.7,
      reviews: 89,
      inStock: true,
    },
    {
      id: "204",
      name: "Papaya",
      price: 50,
      image: "/placeholder.svg?key=abc8",
      category: "Fruits",
      rating: 4.2,
      reviews: 56,
      inStock: true,
    },
  ],
  "3": [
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
      id: "301",
      name: "Yogurt Cup",
      price: 35,
      image: "/placeholder.svg?key=abc9",
      category: "Dairy",
      rating: 4.5,
      reviews: 123,
      inStock: true,
    },
    {
      id: "302",
      name: "Butter",
      price: 140,
      image: "/placeholder.svg?key=abc10",
      category: "Dairy",
      rating: 4.6,
      reviews: 98,
      inStock: true,
    },
    {
      id: "303",
      name: "Paneer",
      price: 200,
      image: "/placeholder.svg?key=abc11",
      category: "Dairy",
      rating: 4.8,
      reviews: 167,
      inStock: true,
    },
    {
      id: "304",
      name: "Mozzarella",
      price: 320,
      image: "/placeholder.svg?key=abc12",
      category: "Dairy",
      rating: 4.3,
      reviews: 45,
      inStock: true,
    },
  ],
  "4": [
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
      id: "401",
      name: "Donut Box",
      price: 60,
      image: "/placeholder.svg?key=abc13",
      category: "Bakery",
      rating: 4.4,
      reviews: 89,
      inStock: true,
    },
    {
      id: "402",
      name: "Muffins",
      price: 75,
      image: "/placeholder.svg?key=abc14",
      category: "Bakery",
      rating: 4.3,
      reviews: 67,
      inStock: true,
    },
    {
      id: "403",
      name: "Baguette",
      price: 45,
      image: "/placeholder.svg?key=abc15",
      category: "Bakery",
      rating: 4.6,
      reviews: 102,
      inStock: true,
    },
    {
      id: "404",
      name: "Cookies",
      price: 50,
      image: "/placeholder.svg?key=abc16",
      category: "Bakery",
      rating: 4.1,
      reviews: 134,
      inStock: true,
    },
  ],
  "5": [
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
      id: "501",
      name: "Popcorn",
      price: 25,
      image: "/placeholder.svg?key=abc17",
      category: "Snacks",
      rating: 4.2,
      reviews: 112,
      inStock: true,
    },
    {
      id: "502",
      name: "Granola Bars",
      price: 120,
      image: "/placeholder.svg?key=abc18",
      category: "Snacks",
      rating: 4.5,
      reviews: 89,
      inStock: true,
    },
    {
      id: "503",
      name: "Dark Chocolate",
      price: 150,
      image: "/placeholder.svg?key=abc19",
      category: "Snacks",
      rating: 4.7,
      reviews: 203,
      inStock: true,
    },
    {
      id: "504",
      name: "Wafers",
      price: 35,
      image: "/placeholder.svg?key=abc20",
      category: "Snacks",
      rating: 4.0,
      reviews: 78,
      inStock: true,
    },
  ],
  "6": [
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
    {
      id: "601",
      name: "Tea Bags",
      price: 80,
      image: "/placeholder.svg?key=abc21",
      category: "Beverages",
      rating: 4.3,
      reviews: 156,
      inStock: true,
    },
    {
      id: "602",
      name: "Mineral Water",
      price: 30,
      image: "/placeholder.svg?key=abc22",
      category: "Beverages",
      rating: 4.2,
      reviews: 234,
      inStock: true,
    },
    {
      id: "603",
      name: "Iced Tea",
      price: 45,
      image: "/placeholder.svg?key=abc23",
      category: "Beverages",
      rating: 4.5,
      reviews: 112,
      inStock: true,
    },
    {
      id: "604",
      name: "Smoothie Mix",
      price: 120,
      image: "/placeholder.svg?key=abc24",
      category: "Beverages",
      rating: 4.4,
      reviews: 67,
      inStock: true,
    },
  ],
}

function CategoryPageContent({ params }: { params: { id: string } }) {
  const categoryId = params.id
  const categoryName = categoryMap[categoryId] || "Products"
  const products = productsByCategory[categoryId] || []

  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 500],
    rating: null,
    inStockOnly: false,
  })
  const [sortBy, setSortBy] = useState("relevance")

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (product.price > filters.priceRange[1]) return false
      if (filters.rating && product.rating < filters.rating) return false
      if (filters.inStockOnly && !product.inStock) return false
      return true
    })

    // Sort
    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating)
    }

    return filtered
  }, [filters, sortBy])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3">
        <div className="container mx-auto px-4 text-sm text-gray-600">
          <span className="cursor-pointer hover:text-primary">Home</span>
          <ChevronRight className="w-4 h-4 inline mx-1" />
          <span className="text-gray-800 font-semibold">{categoryName}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar - Hidden on mobile */}
          <div className="hidden md:block">
            <FilterSidebar onFilterChange={setFilters} />
          </div>

          {/* Products Section */}
          <div className="md:col-span-3">
            {/* Header with Sort */}
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold text-gray-800">{categoryName}</h1>
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Product Count */}
            <div className="mb-4 text-sm text-gray-600">Showing {filteredProducts.length} products</div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-lg">
                <p className="text-gray-500 text-lg">No products found matching your filters</p>
                <Button
                  onClick={() =>
                    setFilters({
                      priceRange: [0, 500],
                      rating: null,
                      inStockOnly: false,
                    })
                  }
                  variant="outline"
                  className="mt-4"
                >
                  Reset Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CategoryPage({ params }: { params: { id: string } }) {
  return (
    <StoreProvider>
      <CategoryPageContent params={params} />
    </StoreProvider>
  )
}
