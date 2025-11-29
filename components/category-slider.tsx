"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

const categories = [
  { id: 1, name: "Vegetables", icon: "🥬", color: "bg-green-100" },
  { id: 2, name: "Fruits", icon: "🍎", color: "bg-red-100" },
  { id: 3, name: "Dairy", icon: "🥛", color: "bg-blue-100" },
  { id: 4, name: "Bakery", icon: "🍞", color: "bg-yellow-100" },
  { id: 5, name: "Snacks", icon: "🍿", color: "bg-orange-100" },
  { id: 6, name: "Beverages", icon: "☕", color: "bg-purple-100" },
  { id: 7, name: "Frozen", icon: "🧊", color: "bg-cyan-100" },
  { id: 8, name: "Household", icon: "🧹", color: "bg-gray-100" },
]

export function CategorySlider() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
      updateScrollButtons()
    }
  }

  const updateScrollButtons = () => {
    if (scrollRef.current) {
      setCanScrollLeft(scrollRef.current.scrollLeft > 0)
      setCanScrollRight(
        scrollRef.current.scrollLeft < scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10,
      )
    }
  }

  return (
    <div className="relative bg-white py-4">
      <div className="container mx-auto px-4">
        <div className="relative flex items-center gap-2">
          {/* Left Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute -left-4 z-10 p-1 bg-white border border-gray-300 rounded-full hover:bg-gray-100 shadow-md"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            onScroll={updateScrollButtons}
            className="flex gap-4 overflow-x-auto scrollbar-hide px-4"
            style={{ scrollBehavior: "smooth" }}
          >
            {categories.map((category) => (
              <Link key={category.id} href={`/category/${category.id}`} className="flex-shrink-0">
                <div className="flex flex-col items-center gap-2 cursor-pointer transition-transform hover:scale-105">
                  <div
                    className={`${category.color} p-4 rounded-full text-2xl w-16 h-16 flex items-center justify-center`}
                  >
                    {category.icon}
                  </div>
                  <span className="text-xs text-center font-medium text-gray-700 w-16 truncate">{category.name}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute -right-4 z-10 p-1 bg-white border border-gray-300 rounded-full hover:bg-gray-100 shadow-md"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  )
}
