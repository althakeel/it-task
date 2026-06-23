import { Check, Heart, ShieldCheck, ShoppingBag, Star, X } from 'lucide-react'
import { useEffect } from 'react'
import { formatPriceInAED } from '../utils/currency'

export default function ProductModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) {
  useEffect(() => {
    if (!product) return undefined
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [product, onClose])

  if (!product) return null

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close details">
          <X size={20} />
        </button>
        <div className="modal-image-panel">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="modal-content">
          <span className="product-category">{product.category}</span>
          <h2 id="modal-title">{product.title}</h2>
          <div className="modal-rating">
            <Star size={16} fill="currentColor" />
            <strong>{product.rating?.rate ?? '4.5'}</strong>
            <span>({product.rating?.count ?? 0} reviews)</span>
          </div>
          <p>{product.description}</p>
          <span className="modal-price">{formatPriceInAED(product.price)}</span>
          <div className="modal-actions">
            <button
              className="add-button"
              type="button"
              onClick={() => {
                onAddToCart(product)
                onClose()
              }}
            >
              <ShoppingBag size={17} /> Add to cart
            </button>
            <button
              className={`modal-wishlist ${isWishlisted ? 'is-saved' : ''}`}
              type="button"
              onClick={() => onToggleWishlist(product)}
              aria-label="Toggle wishlist"
            >
              <Heart size={19} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
          <div className="modal-notes">
            <span><Check size={16} /> In stock and ready to ship</span>
            <span><ShieldCheck size={16} /> 30-day easy returns</span>
          </div>
        </div>
      </section>
    </div>
  )
}
