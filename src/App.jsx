import { useMemo, useState } from 'react'
import { ArrowDown, Instagram, Search, ShoppingBag, Sparkles } from 'lucide-react'
import CartPage from './components/CartPage'
import CheckoutPage from './components/CheckoutPage'
import OrderSuccess from './components/OrderSuccess'
import ProductCard from './components/ProductCard'
import ProductModal from './components/ProductModal'
import ProductSkeleton from './components/ProductSkeleton'
import StoreHeader from './components/StoreHeader'
import WishlistPage from './components/WishlistPage'
import { usePersistentState } from './hooks/usePersistentState'
import { useProducts } from './hooks/useProducts'

const PAGE_SIZE = 8

function App() {
  const { products, isLoading, error, retry } = useProducts()
  const [activeView, setActiveView] = useState('shop')
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cart, setCart] = usePersistentState('marketly-cart', [])
  const [wishlist, setWishlist] = usePersistentState('marketly-wishlist', [])
  const [order, setOrder] = useState(null)
  const [toast, setToast] = useState('')

  const categories = useMemo(
    () => ['all', ...new Set(products.map((product) => product.category))],
    [products],
  )

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory
      return matchesCategory && product.title.toLowerCase().includes(query)
    })
  }, [products, searchTerm, activeCategory])

  const visibleProducts = filteredProducts.slice(0, visibleCount)
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  function navigate(view) {
    if (view === 'checkout' && cart.length === 0) return
    setActiveView(view)
    setSelectedProduct(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function showToast(message) {
    setToast(message)
    window.clearTimeout(showToast.timeout)
    showToast.timeout = window.setTimeout(() => setToast(''), 2200)
  }

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...current, { ...product, quantity: 1 }]
    })
    showToast(`${product.title} added to cart`)
  }

  function changeQuantity(productId, quantity) {
    if (quantity < 1) {
      setCart((current) => current.filter((item) => item.id !== productId))
      return
    }
    setCart((current) =>
      current.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    )
  }

  function toggleWishlist(product) {
    const isSaved = wishlist.some((item) => item.id === product.id)
    setWishlist((current) =>
      isSaved
        ? current.filter((item) => item.id !== product.id)
        : [...current, product],
    )
    showToast(isSaved ? 'Removed from wishlist' : 'Saved to wishlist')
  }

  function placeOrder(customer) {
    setOrder({
      number: `MK${Date.now().toString().slice(-7)}`,
      customer,
      items: cart,
      total: subtotal,
    })
    setCart([])
    setActiveView('success')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function clearFilters() {
    setSearchTerm('')
    setActiveCategory('all')
    setVisibleCount(PAGE_SIZE)
  }

  function renderShop() {
    return (
      <main>
        <section className="hero" id="story">
          <div className="hero-copy">
            <span className="eyebrow">
              <Sparkles size={14} /> Curated for real life
            </span>
            <h1>
              Everyday finds,<br /><em>better chosen.</em>
            </h1>
            <p>
              Useful, beautiful things for the way you actually live.
              Thoughtfully selected, refreshingly uncomplicated.
            </p>
            <a className="hero-link" href="#collection">
              Explore the collection <ArrowDown size={17} />
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-shape">
              <ShoppingBag size={76} strokeWidth={1.2} />
            </div>
            <span className="floating-note note-one">01 / 20</span>
            <span className="floating-note note-two">daily essentials</span>
          </div>
        </section>

        <section className="collection" id="collection">
          <div className="section-heading">
            <div>
              <span className="section-number">01 — THE COLLECTION</span>
              <h2>Find your next favorite.</h2>
            </div>
            <p>
              A small, considered edit of pieces that earn their place in your
              everyday.
            </p>
          </div>

          <div className="controls">
            <label className="search-box">
              <Search size={19} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search the collection"
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value)
                  setVisibleCount(PAGE_SIZE)
                }}
              />
            </label>
            <div className="category-list" aria-label="Product categories">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={activeCategory === category ? 'active' : ''}
                  onClick={() => {
                    setActiveCategory(category)
                    setVisibleCount(PAGE_SIZE)
                  }}
                >
                  {category === 'all' ? 'All pieces' : category}
                </button>
              ))}
            </div>
          </div>

          {!isLoading && !error && (
            <div className="results-meta">
              <span>{filteredProducts.length} pieces</span>
              {(searchTerm || activeCategory !== 'all') && (
                <button type="button" onClick={clearFilters}>Clear filters</button>
              )}
            </div>
          )}

          {isLoading && (
            <div className="product-grid" aria-label="Loading products">
              {Array.from({ length: 8 }, (_, index) => (
                <ProductSkeleton key={index} />
              ))}
            </div>
          )}

          {error && (
            <div className="status-card">
              <span>Something wandered off</span>
              <h3>We couldn’t load the collection.</h3>
              <p>{error}</p>
              <button type="button" onClick={retry}>Try again</button>
            </div>
          )}

          {!isLoading && !error && visibleProducts.length > 0 && (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.some((item) => item.id === product.id)}
                  onViewDetails={setSelectedProduct}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}

          {!isLoading && !error && visibleProducts.length === 0 && (
            <div className="status-card">
              <span>No matches</span>
              <h3>Nothing quite like that.</h3>
              <p>Try a different search or browse all pieces.</p>
              <button type="button" onClick={clearFilters}>View all pieces</button>
            </div>
          )}

          {visibleCount < filteredProducts.length && (
            <div className="load-more-wrap">
              <button
                className="load-more"
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              >
                Load more pieces
                <span>{visibleProducts.length} / {filteredProducts.length}</span>
              </button>
            </div>
          )}
        </section>
      </main>
    )
  }

  return (
    <>
      <StoreHeader
        activeView={activeView}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onNavigate={navigate}
      />

      {activeView === 'shop' && renderShop()}
      {activeView === 'wishlist' && (
        <WishlistPage
          wishlist={wishlist}
          onAddToCart={addToCart}
          onRemove={(id) => setWishlist((current) => current.filter((item) => item.id !== id))}
          onContinueShopping={() => navigate('shop')}
        />
      )}
      {activeView === 'cart' && (
        <CartPage
          cart={cart}
          subtotal={subtotal}
          onChangeQuantity={changeQuantity}
          onRemove={(id) => setCart((current) => current.filter((item) => item.id !== id))}
          onCheckout={() => navigate('checkout')}
          onContinueShopping={() => navigate('shop')}
        />
      )}
      {activeView === 'checkout' && (
        <CheckoutPage
          cart={cart}
          subtotal={subtotal}
          onBack={() => navigate('cart')}
          onPlaceOrder={placeOrder}
        />
      )}
      {activeView === 'success' && order && (
        <OrderSuccess order={order} onContinueShopping={() => navigate('shop')} />
      )}

      <footer id="footer">
        <button className="brand footer-brand brand-button" type="button" onClick={() => navigate('shop')}>
          marketly<span>.</span>
        </button>
        <p>Good things, thoughtfully found.</p>
        <a href="https://instagram.com" aria-label="Visit our Instagram">
          <Instagram size={19} />
        </a>
        <span>© 2026 Marketly</span>
      </footer>

      <ProductModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlist.some((item) => item.id === selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
      />

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}

export default App
