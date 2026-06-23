import { ArrowLeft, Minus, Plus, ShieldCheck, Trash2 } from 'lucide-react'
import { formatPriceInAED } from '../utils/currency'

export default function CartPage({
  cart,
  subtotal,
  onChangeQuantity,
  onRemove,
  onCheckout,
  onContinueShopping,
}) {
  if (cart.length === 0) {
    return (
      <main className="store-page">
        <div className="empty-state">
          <span>YOUR CART</span>
          <h1>Your cart is waiting.</h1>
          <p>Add something you love and it will appear here.</p>
          <button type="button" onClick={onContinueShopping}>
            Browse the collection
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="store-page">
      <button className="back-link" type="button" onClick={onContinueShopping}>
        <ArrowLeft size={17} /> Continue shopping
      </button>
      <div className="page-title">
        <span>YOUR CART</span>
        <h1>Ready when you are.</h1>
        <p>{cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>
      </div>

      <div className="cart-layout">
        <section className="cart-items" aria-label="Cart items">
          {cart.map((item) => (
            <article className="cart-row" key={item.id}>
              <div className="cart-item-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="cart-item-info">
                <span className="product-category">{item.category}</span>
                <h2>{item.title}</h2>
                <span className="cart-unit-price">{formatPriceInAED(item.price)}</span>
                <div className="quantity-control">
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(item.id, item.quantity - 1)}
                    aria-label={`Decrease quantity of ${item.title}`}
                  >
                    <Minus size={15} />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(item.id, item.quantity + 1)}
                    aria-label={`Increase quantity of ${item.title}`}
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>
              <div className="cart-row-end">
                <strong>{formatPriceInAED(item.price * item.quantity)}</strong>
                <button
                  className="remove-button"
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.title}`}
                >
                  <Trash2 size={17} /> Remove
                </button>
              </div>
            </article>
          ))}
        </section>

        <aside className="order-summary">
          <span className="summary-label">ORDER SUMMARY</span>
          <div><span>Subtotal</span><strong>{formatPriceInAED(subtotal)}</strong></div>
          <div><span>Delivery</span><strong className="free-label">FREE</strong></div>
          <div className="summary-total">
            <span>Total</span><strong>{formatPriceInAED(subtotal)}</strong>
          </div>
          <p>VAT included where applicable.</p>
          <button className="checkout-button" type="button" onClick={onCheckout}>
            Continue to checkout
          </button>
          <div className="secure-note">
            <ShieldCheck size={18} />
            <span>Secure checkout · Cash on Delivery available</span>
          </div>
        </aside>
      </div>
    </main>
  )
}
