"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface FilterSidebarProps {
  onFilterChange: (filters: FilterOptions) => void
}

export interface FilterOptions {
  priceRange: [number, number]
  rating: number | null
  inStockOnly: boolean
}

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 500],
    rating: null,
    inStockOnly: false,
  })
  const [expandedSections, setExpandedSections] = useState({
    price: true,
    rating: true,
    stock: true,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleFilterChange = (newFilters: Partial<FilterOptions>) => {
    const updated = { ...filters, ...newFilters }
    setFilters(updated)
    onFilterChange(updated)
  }

  const resetFilters = () => {
    const reset: FilterOptions = {
      priceRange: [0, 500],
      rating: null,
      inStockOnly: false,
    }
    setFilters(reset)
    onFilterChange(reset)
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 h-fit sticky top-20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg">Filters</h3>
        <button onClick={resetFilters} className="text-sm text-primary hover:underline font-medium">
          Reset
        </button>
      </div>

      {/* Price Filter */}
      <div className="border-b border-gray-200 pb-4 mb-4">
        <button onClick={() => toggleSection("price")} className="flex items-center justify-between w-full mb-3">
          <h4 className="font-semibold text-gray-700">Price</h4>
          <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.price ? "rotate-180" : ""}`} />
        </button>

        {expandedSections.price && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="500"
                value={filters.priceRange[1]}
                onChange={(e) =>
                  handleFilterChange({
                    priceRange: [filters.priceRange[0], Number.parseInt(e.target.value)],
                  })
                }
                className="w-full accent-primary"
              />
            </div>
            <div className="text-sm text-gray-600">
              ₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}
            </div>
          </div>
        )}
      </div>

      {/* Rating Filter */}
      <div className="border-b border-gray-200 pb-4 mb-4">
        <button onClick={() => toggleSection("rating")} className="flex items-center justify-between w-full mb-3">
          <h4 className="font-semibold text-gray-700">Rating</h4>
          <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.rating ? "rotate-180" : ""}`} />
        </button>

        {expandedSections.rating && (
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <label key={rating} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  value={rating}
                  checked={filters.rating === rating}
                  onChange={(e) =>
                    handleFilterChange({
                      rating: filters.rating === rating ? null : rating,
                    })
                  }
                  className="accent-primary"
                />
                <span className="text-sm text-gray-600">{rating}★ & above</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Stock Filter */}
      <div>
        <button onClick={() => toggleSection("stock")} className="flex items-center justify-between w-full mb-3">
          <h4 className="font-semibold text-gray-700">Availability</h4>
          <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.stock ? "rotate-180" : ""}`} />
        </button>

        {expandedSections.stock && (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(e) => handleFilterChange({ inStockOnly: e.target.checked })}
              className="accent-primary w-4 h-4"
            />
            <span className="text-sm text-gray-600">In Stock Only</span>
          </label>
        )}
      </div>
    </div>
  )
}
