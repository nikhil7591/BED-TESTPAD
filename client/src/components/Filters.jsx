import React, { useEffect, useState } from 'react'
import { fetchCategories } from '../services/api'

export default function Filters({ filters, setFilters }) {
  const [categories, setCategories] = useState(['all'])
  const [expanded, setExpanded] = useState(true)

  useEffect(() => {
    let mounted = true
    fetchCategories().then(list => {
      if (mounted && list) setCategories(['all', ...list])
    }).catch(()=>{})
    return () => (mounted = false)
  }, [])

  const handleReset = () => {
    setFilters({ page: 1, limit: 20, category: 'all', priceMin: undefined, priceMax: undefined, q: '' })
  }

  return (
    <div className="mb-8">
      {/* Filter Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span>🔍</span> Filters
          </h2>
          {(filters.category !== 'all' || filters.priceMin || filters.priceMax || filters.q) && (
            <button
              onClick={handleReset}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Reset All
            </button>
          )}
        </div>
        
        <button
          onClick={() => setExpanded(!expanded)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800"
        >
          {expanded ? '▼' : '▶'}
        </button>
      </div>

      {/* Filters Content */}
      <div className={`${expanded ? 'block' : 'hidden'} md:block`}>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800 p-6 space-y-5">
          {/* Search */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Search Products
            </label>
            <input 
              type="text" 
              placeholder="Search by name..." 
              value={filters.q ?? ''} 
              onChange={e=>setFilters(f=>({...f, q:e.target.value, page:1}))} 
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500" 
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Category</label>
            <select 
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-white" 
              value={filters.category} 
              onChange={e => setFilters(f => ({ ...f, category: e.target.value, page:1 }))}
            >
              {categories.map(c => (
                <option key={c} value={c}>
                  {c === 'all' ? 'All Categories' : c.charAt(0).toUpperCase() + c.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Price Range
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-600 dark:text-gray-400 mb-1 block">Min (₹)</label>
                <input 
                  type="number" 
                  placeholder="0" 
                  value={filters.priceMin ?? ''} 
                  onChange={e => setFilters(f=>({ ...f, priceMin: e.target.value ? Number(e.target.value) : undefined, page:1 }))} 
                  className="w-full px-3 py-2.5 border border-gray-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-white" 
                />
              </div>

              <div>
                <label className="text-xs text-gray-600 dark:text-gray-400 mb-1 block">Max (₹)</label>
                <input 
                  type="number" 
                  placeholder="999999" 
                  value={filters.priceMax ?? ''} 
                  onChange={e => setFilters(f=>({ ...f, priceMax: e.target.value ? Number(e.target.value) : undefined, page:1 }))} 
                  className="w-full px-3 py-2.5 border border-gray-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-white" 
                />
              </div>
            </div>
          </div>

          {/* Active Filters Display */}
          {(filters.category !== 'all' || filters.priceMin || filters.priceMax || filters.q) && (
            <div className="pt-4 border-t border-gray-200 dark:border-slate-800">
              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">Active Filters:</p>
              <div className="flex flex-wrap gap-2">
                {filters.q && (
                  <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold">
                    Search: {filters.q}
                  </span>
                )}
                {filters.category !== 'all' && (
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full text-xs font-semibold">
                    {filters.category}
                  </span>
                )}
                {filters.priceMin && (
                  <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-xs font-semibold">
                    Min: ₹{filters.priceMin.toLocaleString()}
                  </span>
                )}
                {filters.priceMax && (
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-semibold">
                    Max: ₹{filters.priceMax.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
