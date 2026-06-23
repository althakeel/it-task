import { ArrowUpRight, Heart, ShoppingBag } from 'lucide-react'
import { formatPriceInAED } from '../utils/currency'

export default function ProductCard({
  product,
  isWishlisted,
  onViewDetails,
  onToggleWishlist,
  onAddToCart,
}) {
  return (
    <article className="product-card">
      <button
        className={`wishlist-button ${isWishlisted ? 'is-saved' : ''}`}
        type="button"
        onClick={() => onToggleWishlist(product)}
        aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.title} ${isWishlisted ? 'from' : 'to'} wishlist`}
      >
        <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
      </button>
      <button
        className="product-image-wrap"
        type="button"
        onClick={() => onViewDetails(product)}
        aria-label={`View details for ${product.title}`}
      >
        <img
          className="product-image"
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
      </button>

      <div className="product-content">
        <span className="product-category">{product.category}</span>
        <h3>{product.title}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">{formatPriceInAED(product.price)}</span>
          <button
            className="details-button"
            type="button"
            onClick={() => onViewDetails(product)}
          >
            View details <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
        <button className="card-cart-button" type="button" onClick={() => onAddToCart(product)}>
          <ShoppingBag size={16} /> Add to cart
        </button>
      </div>
    </article>
  )
}
