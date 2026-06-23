import { Heart, ShoppingBag } from 'lucide-react'

export default function StoreHeader({
  activeView,
  cartCount,
  wishlistCount,
  onNavigate,
}) {
  return (
    <header className="site-header">
      <button
        className="brand brand-button"
        type="button"
        onClick={() => onNavigate('shop')}
        aria-label="Marketly home"
      >
        marketly<span>.</span>
      </button>

      <nav aria-label="Main navigation">
        <button
          className={activeView === 'shop' ? 'nav-active' : ''}
          type="button"
          onClick={() => onNavigate('shop')}
        >
          Shop
        </button>
        <button
          className={activeView === 'wishlist' ? 'nav-active' : ''}
          type="button"
          onClick={() => onNavigate('wishlist')}
        >
          Wishlist
        </button>
        <button
          className={activeView === 'cart' ? 'nav-active' : ''}
          type="button"
          onClick={() => onNavigate('cart')}
        >
          Cart
        </button>
      </nav>

      <div className="header-actions">
        <button
          className="header-icon-button"
          type="button"
          onClick={() => onNavigate('wishlist')}
          aria-label={`Wishlist with ${wishlistCount} items`}
        >
          <Heart size={20} />
          {wishlistCount > 0 && <span>{wishlistCount}</span>}
        </button>
        <button
          className="header-icon-button"
          type="button"
          onClick={() => onNavigate('cart')}
          aria-label={`Shopping cart with ${cartCount} items`}
        >
          <ShoppingBag size={20} />
          <span>{cartCount}</span>
        </button>
      </div>
    </header>
  )
}
