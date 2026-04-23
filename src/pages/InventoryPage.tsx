import { useMemo, useState } from 'react'
import { MOCK_PRODUCTS, type Product } from '../mocks/products'

function formatPeso(n: number) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 0,
  }).format(n)
}

function stockStatus(p: Product): { label: string; tone: 'ok' | 'mid' | 'low' } {
  if (p.stock <= 5) return { label: 'Low', tone: 'low' }
  if (p.stock <= 20) return { label: 'OK', tone: 'mid' }
  return { label: 'In stock', tone: 'ok' }
}

export function InventoryPage() {
  const [query, setQuery] = useState('')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return MOCK_PRODUCTS
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <div className="page inv-page">
      <header className="page-header inv-header">
        <div>
          <h1>Inventory</h1>
          <p className="page-lead">Stock levels and product master (view only).</p>
        </div>
        <button type="button" className="btn primary">
          Add product
        </button>
      </header>

      <div className="inv-toolbar">
        <input
          className="input inv-search"
          type="search"
          placeholder="Filter by name, SKU, or category…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="inv-meta">
          {rows.length} product{rows.length === 1 ? '' : 's'}
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Product</th>
              <th>Category</th>
              <th className="num">On hand</th>
              <th className="num">Price</th>
              <th>Status</th>
              <th className="actions-col" />
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const s = stockStatus(p)
              return (
                <tr key={p.id}>
                  <td>
                    <code className="sku-cell">{p.sku}</code>
                  </td>
                  <td>
                    <div className="cell-name">{p.name}</div>
                  </td>
                  <td>{p.category}</td>
                  <td className="num">{p.stock}</td>
                  <td className="num">{formatPeso(p.price)}</td>
                  <td>
                    <span className={`badge badge-${s.tone}`}>{s.label}</span>
                  </td>
                  <td className="actions-col">
                    <button type="button" className="icon-btn" title="Edit (UI)">
                      Edit
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="empty-hint">No products match this search.</p>
        )}
      </div>
    </div>
  )
}
