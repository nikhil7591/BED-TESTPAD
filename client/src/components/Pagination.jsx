import React from 'react'

export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null
  const pages = []
  const start = Math.max(1, page - 2)
  const end = Math.min(totalPages, page + 2)
  for (let i = start; i <= end; i++) pages.push(i)

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mt-12 pb-8">
      <button 
        onClick={() => setPage(p => Math.max(1, p - 1))} 
        disabled={page === 1} 
        className="px-4 py-2.5 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors font-semibold text-sm"
      >
        ← Previous
      </button>
      
      {start > 1 && (
        <>
          <button 
            onClick={() => setPage(1)}
            className="px-3 py-2.5 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors font-semibold text-sm"
          >
            1
          </button>
          <span className="px-2 py-2.5 text-gray-500 dark:text-gray-400">...</span>
        </>
      )}
      
      {pages.map(pn => (
        <button 
          key={pn} 
          onClick={() => setPage(pn)} 
          className={`px-3.5 py-2.5 border rounded-lg transition-all font-semibold text-sm ${
            pn === page 
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg' 
              : 'border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-800'
          }`}
        >
          {pn}
        </button>
      ))}
      
      {end < totalPages && (
        <>
          <span className="px-2 py-2.5 text-gray-500 dark:text-gray-400">...</span>
          <button 
            onClick={() => setPage(totalPages)}
            className="px-3 py-2.5 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors font-semibold text-sm"
          >
            {totalPages}
          </button>
        </>
      )}
      
      <button 
        onClick={() => setPage(p => Math.min(totalPages, p + 1))} 
        disabled={page === totalPages} 
        className="px-4 py-2.5 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors font-semibold text-sm"
      >
        Next →
      </button>
    </div>
  )
}
