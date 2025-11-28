import React, { useEffect, useState } from 'react'
import { fetchProducts } from '../services/api'
import ProductCard from '../components/ProductCard'
import Filters from '../components/Filters'
import Pagination from '../components/Pagination'

export default function Home() {
  const [productsData, setProductsData] = useState({ products: [], page: 1, totalPages: 1, total: 0, limit:20 })
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({ page: 1, limit: 20, category: 'all', priceMin: undefined, priceMax: undefined, q: '' })

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchProducts(filters).then(data => {
      if (!mounted || !data) return
      setProductsData(data)
      setLoading(false)
    }).catch(err=>{
      console.error(err);
      setLoading(false);
    })
    return () => mounted = false
  }, [filters])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Discover Premium Tech
            </h1>
            <p className="text-indigo-100 text-lg md:text-xl mb-6">
              Explore our curated collection of cutting-edge technology products at unbeatable prices
            </p>
            <div className="flex items-center gap-4">
              <span className="text-3xl">📱</span>
              <span className="text-3xl">💻</span>
              <span className="text-3xl">⌚</span>
              <span className="text-3xl">🎧</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <Filters filters={filters} setFilters={setFilters} />

        {/* Results Info */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {filters.q ? `Search Results for "${filters.q}"` : 'All Products'}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Showing {productsData.products.length} of {productsData.total} products
            </p>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="relative w-16 h-16 mb-4">
              <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-slate-700"></div>
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-indigo-600 animate-spin"></div>
            </div>
            <p className="text-gray-600 dark:text-gray-400 font-semibold">Loading amazing products...</p>
          </div>
        ) : productsData.products.length > 0 ? (
          <>
            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {productsData.products.map(p => <ProductCard key={p._id} p={p} />)}
            </div>

            {/* Pagination */}
            <Pagination page={productsData.page} totalPages={productsData.totalPages} setPage={(p)=>setFilters(f=>({...f, page: p}))} />
          </>
        ) : (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No products found</p>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Try adjusting your search criteria or browse all products</p>
            <button
              onClick={() => setFilters({ page: 1, limit: 20, category: 'all', priceMin: undefined, priceMax: undefined, q: '' })}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              View All Products
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">About TechHub</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Your trusted source for premium technology products</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-indigo-600">Shop</a></li>
                <li><a href="#" className="hover:text-indigo-600">Orders</a></li>
                <li><a href="#" className="hover:text-indigo-600">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-indigo-600">FAQ</a></li>
                <li><a href="#" className="hover:text-indigo-600">Privacy</a></li>
                <li><a href="#" className="hover:text-indigo-600">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-slate-800 pt-8">
            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              © 2024 TechHub Store. All rights reserved. | Phase 1 Release
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
