import React, { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ p }) {
  const [addedToCart, setAddedToCart] = useState(false)
  const [hover, setHover] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(p, 1)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < Math.round(rating) ? 'text-yellow-400 text-sm' : 'text-gray-300 text-sm'}>★</span>
        ))}
        <span className="text-xs text-gray-500 ml-1">({p.reviews})</span>
      </div>
    )
  }

  return (
    <div 
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden h-full flex flex-col shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-slate-800"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-900 h-52 group">
        <img 
          src={p.image} 
          alt={p.title} 
          className={`w-full h-full object-cover transition-transform duration-500 ${hover ? 'scale-110' : 'scale-100'}`}
        />
        
        {/* Category Badge */}
        <div className="absolute top-3 right-3">
          <span className="inline-block bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            {p.category.slice(0, 1).toUpperCase() + p.category.slice(1)}
          </span>
        </div>

        {/* Stock Badge */}
        <div className="absolute top-3 left-3">
          {p.stock > 0 ? (
            <span className="inline-block bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
              In Stock
            </span>
          ) : (
            <span className="inline-block bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
              Out of Stock
            </span>
          )}
        </div>

        {/* Quick View Overlay */}
        {hover && (
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center transition-all duration-300">
            <span className="text-white text-sm font-semibold">Quick View</span>
          </div>
        )}
      </div>
      
      {/* Content Container */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Title */}
        <h3 className="font-bold text-gray-900 dark:text-white line-clamp-2 mb-2 text-sm leading-snug">
          {p.title}
        </h3>
        
        {/* Description */}
        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-3 flex-grow">
          {p.description}
        </p>
        
        {/* Rating */}
        <div className="mb-4">
          {renderStars(p.rating || 0)}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-slate-700 pt-3 mt-auto">
          {/* Price & Stock Info */}
          <div className="flex items-end justify-between gap-2 mb-3">
            <div>
              <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
                ₹{p.price.toLocaleString()}
              </p>
              {p.stock > 0 && (
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {p.stock} items left
                </p>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button 
            onClick={handleAddToCart}
            disabled={p.stock === 0}
            className={`w-full py-2.5 px-3 rounded-lg text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
              addedToCart
                ? 'bg-green-500 text-white'
                : p.stock === 0
                ? 'bg-gray-300 dark:bg-slate-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-lg'
            }`}
          >
            {addedToCart ? (
              <>
                <span>✓</span> Added to Cart
              </>
            ) : p.stock === 0 ? (
              'Out of Stock'
            ) : (
              <>
                <span>🛒</span> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
