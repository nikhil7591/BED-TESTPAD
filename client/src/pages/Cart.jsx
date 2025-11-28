import React from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, checkout } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    if (checkout()) {
      alert('✅ Order placed successfully!')
      navigate('/orders')
    }
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 pt-24">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl shadow-lg p-12 text-center border border-indigo-200 dark:border-slate-700">
            <p className="text-6xl mb-4">🛒</p>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">Start shopping to add items to your cart</p>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all transform hover:scale-105"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-24">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">🛒 Shopping Cart</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">{cart.length} item{cart.length !== 1 ? 's' : ''} in your cart</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item._id} className="bg-white dark:bg-slate-900 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-slate-800 p-6 flex gap-6">
                <div className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-28 h-28 object-cover rounded-xl"
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.category}</p>
                  <p className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mt-2">₹{item.price.toLocaleString()}</p>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <div className="flex items-center gap-3 bg-gray-100 dark:bg-slate-800 rounded-xl p-2">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="px-3 py-1 text-indigo-600 hover:bg-indigo-100 dark:hover:bg-slate-700 rounded-lg transition-colors font-bold"
                    >
                      −
                    </button>
                    <span className="px-4 py-1 font-bold text-gray-900 dark:text-white w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="px-3 py-1 text-indigo-600 hover:bg-indigo-100 dark:hover:bg-slate-700 rounded-lg transition-colors font-bold"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Subtotal</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-slate-800 font-semibold text-sm transition-colors px-3 py-1 rounded-lg"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-8 sticky top-28 border border-gray-200 dark:border-slate-800">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b-2 border-gray-200 dark:border-slate-700">
                <div className="flex justify-between text-gray-700 dark:text-gray-300">
                  <span>Items ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
                  <span className="font-semibold">₹{getCartTotal().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700 dark:text-gray-300">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-gray-700 dark:text-gray-300">
                  <span>Tax (0%)</span>
                  <span className="font-semibold">₹0</span>
                </div>
              </div>

              <div className="flex justify-between text-2xl font-bold text-gray-900 dark:text-white mb-8 bg-indigo-50 dark:bg-slate-800 p-4 rounded-xl">
                <span>Total</span>
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">₹{getCartTotal().toLocaleString()}</span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-xl font-bold text-lg transition-all transform hover:scale-105 mb-3"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => navigate('/')}
                className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-900 dark:text-white py-3 rounded-xl font-semibold transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
