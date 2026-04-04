import { Trash2, ExternalLink, TrendingDown, TrendingUp } from 'lucide-react'

export default function ProductCard({ product, onDelete }) {
  const discount = product.original_price
    ? Math.round(((product.original_price - product.current_price) / product.original_price) * 100)
    : null

  const isDropped = discount && discount > 0

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-gray-600 transition group">

      {/* Product Image */}
      <div className="bg-gray-800 rounded-xl h-40 mb-4 flex items-center justify-center overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain p-2"
          />
        ) : (
          <span className="text-4xl">🛍️</span>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="text-white font-medium text-sm leading-snug line-clamp-2">
          {product.name}
        </h3>

        {/* Price Row */}
        <div className="flex items-end gap-2">
          <span className="text-emerald-400 font-bold text-xl">
            ₹{product.current_price?.toLocaleString()}
          </span>
          {product.original_price && (
            <span className="text-gray-500 text-sm line-through">
              ₹{product.original_price?.toLocaleString()}
            </span>
          )}
        </div>

        {/* Discount Badge */}
        {discount !== null && (
          <div className={`flex items-center gap-1 text-xs font-medium ${isDropped ? 'text-emerald-400' : 'text-red-400'}`}>
            {isDropped ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
            {isDropped ? `${discount}% drop from original` : 'Price increased'}
          </div>
        )}

        {/* Target Price */}
        {product.target_price && (
          <div className="text-xs text-gray-500">
            Target: <span className="text-gray-300">₹{product.target_price?.toLocaleString()}</span>
            {product.current_price <= product.target_price && (
              <span className="ml-2 text-emerald-400 font-medium">🎯 Target reached!</span>
            )}
          </div>
        )}

        {/* Courier Badge */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded-md">
            {product.courier}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-800">
        
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition"
        >
          <ExternalLink size={13} />
          View product
        </a>
        <button
          onClick={() => onDelete(product.id)}
          className="ml-auto text-gray-600 hover:text-red-400 transition"
        >
          <Trash2 size={15} />
        </button>
      </div>

    </div>
  )
}