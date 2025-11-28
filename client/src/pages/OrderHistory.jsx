import React from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

export default function OrderHistory() {
  const { orders } = useCart()
  const navigate = useNavigate()

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 pt-24">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl shadow-lg p-12 text-center border border-indigo-200 dark:border-slate-700">
            <p className="text-6xl mb-4">📦</p>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">No Orders Yet</h1>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">You haven't placed any orders. Start shopping now!</p>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all transform hover:scale-105"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pt-24">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">📦 Order History</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">{orders.length} order{orders.length !== 1 ? 's' : ''}</p>

        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white dark:bg-slate-900 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-slate-800 p-8">
              {/* Order Header */}
              <div className="flex justify-between items-start mb-8 pb-6 border-b-2 border-gray-200 dark:border-slate-700">
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{order.id}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">📅 {order.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Status</p>
                  <span className="inline-block bg-gradient-to-r from-green-400 to-emerald-400 text-white px-4 py-2 rounded-full text-sm font-bold">
                    ✓ {order.status}
                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="mb-8">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Items Ordered</h3>
                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div key={item._id} className="flex justify-between items-center p-4 bg-gray-50 dark:bg-slate-800 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                      <div className="flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">{item.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Qty: <span className="font-semibold">{item.quantity}</span></p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900 dark:text-white">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          ₹{item.price.toLocaleString()} each
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Total */}
              <div className="flex justify-between items-center pt-6 border-t-2 border-gray-200 dark:border-slate-700 bg-indigo-50 dark:bg-slate-800 p-4 rounded-xl">
                <div>
                  <p className="font-bold text-lg text-gray-900 dark:text-white">Order Total</p>
                </div>
                <p className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">₹{order.total.toLocaleString()}</p>
              </div>

              {/* Order Actions */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => navigate('/')}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-xl font-bold transition-all transform hover:scale-105"
                >
                  Shop Again
                </button>
                <button
                  className="flex-1 bg-gray-200 hover:bg-gray-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-900 dark:text-white py-3 rounded-xl font-bold transition-colors"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 bg-gray-200 hover:bg-gray-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-900 dark:text-white px-8 py-3 rounded-xl font-bold transition-colors"
          >
            ← Back to Shopping
          </button>
        </div>
      </div>
    </div>
  )
}
