export default function ProductCard({ product, onDelete }) {
  return (
    <div style={{
      background: '#1f2937',
      border: '1px solid #374151',
      borderRadius: '16px',
      padding: '20px',
      color: 'white'
    }}>
      <h3 style={{ fontSize: '14px', marginBottom: '8px', color: 'white' }}>
        {product.name}
      </h3>
      <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#34d399', marginBottom: '8px' }}>
        Rs.{product.current_price?.toLocaleString()}
      </p>
      {product.original_price && (
        <p style={{ fontSize: '13px', color: '#9ca3af', textDecoration: 'line-through', marginBottom: '8px' }}>
          Rs.{product.original_price?.toLocaleString()}
        </p>
      )}
      {product.target_price && (
        <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '8px' }}>
          Target: Rs.{product.target_price?.toLocaleString()}
        </p>
      )}
      <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '12px' }}>
        {product.courier}
      </p>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #374151', paddingTop: '12px' }}>
        <a href={product.url} target="_blank" rel="noopener noreferrer"
          style={{ fontSize: '12px', color: '#9ca3af' }}>
          View product
        </a>
        <button onClick={() => onDelete(product.id)}
          style={{ fontSize: '12px', color: '#f87171', background: 'none', border: 'none', cursor: 'pointer' }}>
          Delete
        </button>
      </div>
    </div>
  )
}