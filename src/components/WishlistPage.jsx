import { ArrowLeft, Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { formatPriceInAED } from '../utils/currency'

export default function WishlistPage({
  wishlist,
  onAddToCart,
  onRemove,
  onContinueShopping,
}) {
  return (
    <main className="store-page">
      <button className="back-link" type="button" onClick={onContinueShopping}>
        <ArrowLeft size={17} /> Back to shop
      </button>
      <div className="page-title">
        <span>YOUR WISHLIST</span>
        <h1>Saved for later.</h1>
        <p>{wishlist.length} {wishlist.length === 1 ? 'favorite' : 'favorites'}</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-state compact">
          <Heart size={34} strokeWidth={1.3} />
          <h2>No favorites yet.</h2>
          <p>Tap the heart on any product to save it here.</p>
          <button type="button" onClick={onContinueShopping}>Find something lovely</button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <article className="wishlist-card" key={product.id}>
              <div className="wishlist-image">
                <img src={product.image} alt={product.title} />
              </div>
              <div className="wishlist-content">
                <span className="product-category">{product.category}</span>
                <h2>{product.title}</h2>
                <strong>{formatPriceInAED(product.price)}</strong>
                <div className="wishlist-actions">
                  <button type="button" onClick={() => onAddToCart(product)}>
                    <ShoppingBag size={16} /> Add to cart
                  </button>
                  <button
                    className="wishlist-remove"
                    type="button"
                    onClick={() => onRemove(product.id)}
                    aria-label={`Remove ${product.title} from wishlist`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
