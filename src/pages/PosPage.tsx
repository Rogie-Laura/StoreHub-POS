import { useMemo, useState } from 'react'
import { CATEGORIES, MOCK_PRODUCTS, type Product } from '../mocks/products'

type Line = { product: Product; qty: number }

const TAX_RATE = 0.12

function formatPeso(n: number) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 0,
  }).format(n)
}

export function PosPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('All')
  const [lines, setLines] = useState<Line[]>([])

  const products = useMemo(() => {
    return MOCK_PRODUCTS.filter((p) => {
      const q = query.trim().toLowerCase()
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      const matchC = category === 'All' || p.category === category
      return matchQ && matchC
    })
  }, [query, category])

  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0)
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax

  function addLine(product: Product) {
    if (product.stock < 1) return
    setLines((prev) => {
      const i = prev.findIndex((l) => l.product.id === product.id)
      if (i === -1) return [...prev, { product, qty: 1 }]
      const next = [...prev]
      if (next[i]!.product.stock <= next[i]!.qty) return prev
      next[i] = { ...next[i]!, qty: next[i]!.qty + 1 }
      return next
    })
  }

  function setQty(productId: string, qty: number) {
    setLines((prev) => {
      if (qty < 1) return prev.filter((l) => l.product.id !== productId)
      return prev.map((l) => {
        if (l.product.id !== productId) return l
        const max = l.product.stock
        return { ...l, qty: Math.min(qty, max) }
      })
    })
  }

  function clearCart() {
    setLines([])
  }

  return (
    <div className="page pos-page">
      <header className="page-header pos-header">
        <div>
          <h1>Point of sale</h1>
          <p className="page-lead">Search, tap items, and check out (UI only).</p>
        </div>
      </header>

      <div className="pos-grid">
        <section className="pos-catalog" aria-label="Product catalog">
          <div className="pos-toolbar">
            <input
              className="input search-input"
              type="search"
              placeholder="Search name or SKU…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
            <div className="chip-row" role="tablist" aria-label="Category">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={category === c}
                  className={category === c ? 'chip is-active' : 'chip'}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="product-grid">
            {products.map((p) => {
              const disabled = p.stock < 1
              return (
                <button
                  key={p.id}
                  type="button"
                  className="product-tile"
                  disabled={disabled}
                  onClick={() => addLine(p)}
                >
                  <div
                    className="product-thumb"
                    style={{ background: p.color }}
                  />
                  <div className="product-meta">
                    <div className="product-name">{p.name}</div>
                    <div className="product-sku">{p.sku}</div>
                    <div className="product-bottom">
                      <span className="product-price">
                        {formatPeso(p.price)}
                      </span>
                      <span
                        className={
                          p.stock <= 5 ? 'stock-tag is-warn' : 'stock-tag'
                        }
                      >
                        {p.stock} left
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
            {products.length === 0 && (
              <p className="empty-hint">No products match this filter.</p>
            )}
          </div>
        </section>

        <aside className="pos-cart" aria-label="Cart">
          <div className="cart-head">
            <h2>Current sale</h2>
            {lines.length > 0 && (
              <button
                type="button"
                className="link-btn"
                onClick={clearCart}
              >
                Clear
              </button>
            )}
          </div>
          <ul className="cart-lines">
            {lines.length === 0 && (
              <li className="cart-empty">Add items from the left.</li>
            )}
            {lines.map((l) => (
              <li key={l.product.id} className="cart-line">
                <div>
                  <div className="line-name">{l.product.name}</div>
                  <div className="line-unit">
                    {formatPeso(l.product.price)} each
                  </div>
                </div>
                <div className="line-qty">
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Decrease"
                    onClick={() => setQty(l.product.id, l.qty - 1)}
                  >
                    −
                  </button>
                  <span className="qty-val">{l.qty}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label="Increase"
                    onClick={() => setQty(l.product.id, l.qty + 1)}
                    disabled={l.qty >= l.product.stock}
                  >
                    +
                  </button>
                </div>
                <div className="line-total">
                  {formatPeso(l.product.price * l.qty)}
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-totals">
            <div className="tot-row">
              <span>Subtotal</span>
              <span>{formatPeso(subtotal)}</span>
            </div>
            <div className="tot-row">
              <span>VAT (12%)</span>
              <span>{formatPeso(tax)}</span>
            </div>
            <div className="tot-row tot-grand">
              <span>Total</span>
              <span>{formatPeso(total)}</span>
            </div>
          </div>
          <button
            type="button"
            className="btn primary full"
            disabled={lines.length === 0}
          >
            Charge {formatPeso(total)}
          </button>
        </aside>
      </div>
    </div>
  )
}
