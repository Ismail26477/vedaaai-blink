"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { StoreProvider } from "@/lib/store-context"
import { useStore } from "@/lib/store-context"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { User, LogOut, Package, Heart, Settings, MapPin } from "lucide-react"

function AccountContent() {
  const router = useRouter()
  const { user, setUser, isLoggedIn } = useStore()
  const [activeTab, setActiveTab] = useState("orders")

  if (!isLoggedIn || !user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-8">Please log in to view your account</p>
          <Link href="/login">
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-3">Sign In</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    setUser(null)
    router.push("/")
  }

  const orders = [
    {
      id: "VD123ABC456",
      date: "2024-11-25",
      amount: 450,
      status: "Delivered",
      items: "Fresh Tomatoes, Organic Carrots",
    },
    {
      id: "VD122XYZ789",
      date: "2024-11-24",
      amount: 320,
      status: "Delivered",
      items: "Full Cream Milk, Cheddar Cheese",
    },
    {
      id: "VD121DEF456",
      date: "2024-11-23",
      amount: 200,
      status: "In Transit",
      items: "Red Apples, Bananas",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
              {/* User Info */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{user.name}</h3>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
              </div>

              {/* Menu Items */}
              <nav className="space-y-2 mb-6">
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === "orders"
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Package className="w-5 h-5" />
                  <span>My Orders</span>
                </button>

                <button
                  onClick={() => setActiveTab("wishlist")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === "wishlist"
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  <span>Wishlist</span>
                </button>

                <button
                  onClick={() => setActiveTab("addresses")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === "addresses"
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <MapPin className="w-5 h-5" />
                  <span>Addresses</span>
                </button>

                <button
                  onClick={() => setActiveTab("settings")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === "settings"
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Settings className="w-5 h-5" />
                  <span>Settings</span>
                </button>
              </nav>

              {/* Logout */}
              <Button
                onClick={handleLogout}
                variant="outline"
                className="w-full text-red-600 border-red-300 hover:bg-red-50 font-semibold gap-2 bg-transparent"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </Button>
            </div>
          </div>

          {/* Content Area */}
          <div className="md:col-span-3">
            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h2>

                {orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="font-bold text-gray-800">Order #{order.id}</h3>
                            <p className="text-sm text-gray-600">{order.date}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-primary">₹{order.amount}</div>
                            <span
                              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                                order.status === "Delivered"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{order.items}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">No orders yet</p>
                  </div>
                )}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === "wishlist" && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Wishlist</h2>
                <div className="text-center py-12">
                  <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">Your wishlist is empty</p>
                </div>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Saved Addresses</h2>
                <Button className="bg-primary hover:bg-primary/90 text-white font-bold mb-6">Add New Address</Button>
                <div className="text-center py-12">
                  <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No addresses saved</p>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Settings</h2>

                <div className="space-y-6">
                  <div className="pb-6 border-b border-gray-200">
                    <h3 className="font-bold text-gray-800 mb-3">Notification Preferences</h3>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-primary" />
                      <span className="text-gray-700">Email notifications</span>
                    </label>
                  </div>

                  <div className="pb-6 border-b border-gray-200">
                    <h3 className="font-bold text-gray-800 mb-3">Account Management</h3>
                    <Button variant="outline" className="border-red-300 text-red-600 hover:bg-red-50 bg-transparent">
                      Delete Account
                    </Button>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">About</h3>
                    <p className="text-sm text-gray-600">vedaaai v1.0</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AccountPage() {
  return (
    <StoreProvider>
      <AccountContent />
    </StoreProvider>
  )
}
