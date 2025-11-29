"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useStore } from "@/lib/store-context"
import { Button } from "@/components/ui/button"
import { Search, ShoppingCart, User, Menu, X } from "lucide-react"

export function Navbar() {
  const router = useRouter()
  const { cartItems, isLoggedIn } = useStore()
  const [searchInput, setSearchInput] = useState("")
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchInput.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchInput)}`)
    }
  }

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <span className="hidden sm:inline font-bold text-xl text-primary">vedaaai</span>
            </Link>

            {/* Search Bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-8">
              <div className="relative w-full max-w-md">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </form>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <Link href={isLoggedIn ? "/account" : "/login"}>
                <Button variant="ghost" size="sm" className="gap-2">
                  <User className="w-5 h-5" />
                  <span>{isLoggedIn ? "Account" : "Sign In"}</span>
                </Button>
              </Link>

              <Link href="/cart">
                <Button variant="ghost" size="sm" className="relative">
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2" onClick={() => setShowMobileMenu(!showMobileMenu)}>
              {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Search - Visible below navbar on mobile */}
          <form onSubmit={handleSearch} className="md:hidden pb-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="container mx-auto px-4 py-4 space-y-4">
              <Link href={isLoggedIn ? "/account" : "/login"} className="block">
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <User className="w-5 h-5" />
                  <span>{isLoggedIn ? "Account" : "Sign In"}</span>
                </Button>
              </Link>

              <Link href="/cart" className="block">
                <Button variant="ghost" className="w-full justify-start gap-2 relative">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Cart</span>
                  {cartCount > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
