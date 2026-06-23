import { ArrowLeft, Banknote, Check, MapPin, PackageCheck } from 'lucide-react'
import { useState } from 'react'
import { formatPriceInAED } from '../utils/currency'

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  emirate: 'Dubai',
  address: '',
  landmark: '',
}

export default function CheckoutPage({ cart, subtotal, onBack, onPlaceOrder }) {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
  }

  function submitOrder(event) {
    event.preventDefault()
    setSubmitted(true)
    if (!event.currentTarget.checkValidity()) return
    onPlaceOrder(form)
  }

  return (
    <main className="store-page checkout-page">
      <button className="back-link" type="button" onClick={onBack}>
        <ArrowLeft size={17} /> Back to cart
      </button>
      <div className="page-title">
        <span>CHECKOUT</span>
        <h1>Almost yours.</h1>
        <p>Delivery across the UAE · Pay when your order arrives</p>
      </div>

      <form className="checkout-layout" onSubmit={submitOrder} noValidate>
        <div className="checkout-form">
          <section className="checkout-section">
            <div className="checkout-section-title">
              <MapPin size={20} />
              <div><span>01</span><h2>Delivery details</h2></div>
            </div>
            <div className="form-grid">
              <label className="full-field">
                Full name
                <input name="fullName" value={form.fullName} onChange={updateField} required />
                {submitted && !form.fullName && <small>Please enter your name.</small>}
              </label>
              <label>
                Mobile number
                <input
                  name="phone"
                  type="tel"
                  placeholder="+971 50 123 4567"
                  value={form.phone}
                  onChange={updateField}
                  pattern="[+0-9 ()-]{7,}"
                  required
                />
                {submitted && !form.phone && <small>Please enter your mobile number.</small>}
              </label>
              <label>
                Email
                <input name="email" type="email" value={form.email} onChange={updateField} required />
                {submitted && !form.email && <small>Please enter your email.</small>}
              </label>
              <label>
                Emirate
                <select name="emirate" value={form.emirate} onChange={updateField}>
                  {['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'].map((emirate) => (
                    <option key={emirate}>{emirate}</option>
                  ))}
                </select>
              </label>
              <label className="full-field">
                Full delivery address
                <textarea
                  name="address"
                  rows="3"
                  placeholder="Building, street, area"
                  value={form.address}
                  onChange={updateField}
                  required
                />
                {submitted && !form.address && <small>Please enter your delivery address.</small>}
              </label>
              <label className="full-field">
                Landmark or delivery note <span>(optional)</span>
                <input name="landmark" value={form.landmark} onChange={updateField} />
              </label>
            </div>
          </section>

          <section className="checkout-section">
            <div className="checkout-section-title">
              <Banknote size={20} />
              <div><span>02</span><h2>Payment method</h2></div>
            </div>
            <label className="payment-option">
              <input type="radio" name="payment" defaultChecked />
              <span className="payment-icon"><Banknote size={24} /></span>
              <span>
                <strong>Cash on Delivery</strong>
                <small>Pay in cash when your order arrives.</small>
              </span>
              <Check className="payment-check" size={18} />
            </label>
          </section>
        </div>

        <aside className="order-summary checkout-summary">
          <span className="summary-label">YOUR ORDER</span>
          <div className="checkout-products">
            {cart.map((item) => (
              <div className="checkout-product" key={item.id}>
                <div>
                  <img src={item.image} alt="" />
                  <span>{item.quantity}</span>
                </div>
                <p>{item.title}</p>
                <strong>{formatPriceInAED(item.price * item.quantity)}</strong>
              </div>
            ))}
          </div>
          <div><span>Subtotal</span><strong>{formatPriceInAED(subtotal)}</strong></div>
          <div><span>Delivery</span><strong className="free-label">FREE</strong></div>
          <div className="summary-total">
            <span>Total due on delivery</span>
            <strong>{formatPriceInAED(subtotal)}</strong>
          </div>
          <button className="checkout-button" type="submit">
            <PackageCheck size={18} /> Place COD order
          </button>
          <p className="terms-note">By placing your order, you agree to our delivery and return terms.</p>
        </aside>
      </form>
    </main>
  )
}
