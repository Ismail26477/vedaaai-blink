"use client"
import Link from "next/link"
import { StoreProvider } from "@/lib/store-context"
import { Button } from "@/components/ui/button"
import { CheckCircle, Package, Truck, Home } from "lucide-react"

function OrderSuccessContent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 text-center">
        {/* Success Icon */}
        <div className="mb-8">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Confirmed!</h1>
        <p className="text-gray-600 mb-8">Thank you for your order. Your items will be delivered soon.</p>

        {/* Order Details */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8 space-y-4">
          <div className="flex items-center justify-center gap-3 text-sm text-gray-600 py-2">
            <Package className="w-5 h-5" />
            <span>Order is being prepared</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-sm text-gray-600 py-2">
            <Truck className="w-5 h-5 text-primary" />
            <span>Will be delivered in 10 minutes</span>
          </div>
          <div className="text-sm font-semibold text-gray-700 pt-2">
            Order #: VD{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </div>
        </div>

        {/* Tracking Info */}
        <div className="bg-primary/10 rounded-lg p-4 mb-8">
          <p className="text-sm text-gray-700 font-semibold mb-2">Tracking your order</p>
          <div className="h-1 bg-gray-300 rounded-full overflow-hidden">
            <div className="h-full bg-primary w-1/3 animate-pulse" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link href="/account">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg transition-all hover:shadow-lg">
              View Order Status
            </Button>
          </Link>

          <Link href="/">
            <Button
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary/10 font-bold py-3 rounded-lg flex items-center justify-center gap-2 bg-transparent"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Info Text */}
        <p className="text-xs text-gray-500 mt-8">
          A confirmation email has been sent to your registered email address.
        </p>
      </div>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <StoreProvider>
      <OrderSuccessContent />
    </StoreProvider>
  )
}
