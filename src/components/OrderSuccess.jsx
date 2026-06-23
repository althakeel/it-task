import { Check, PackageCheck } from 'lucide-react'
import { formatPriceInAED } from '../utils/currency'

export default function OrderSuccess({ order, onContinueShopping }) {
  return (
    <main className="store-page success-page">
      <div className="success-mark">
        <Check size={40} />
      </div>
      <span>ORDER CONFIRMED</span>
      <h1>Thank you, {order.customer.fullName.split(' ')[0]}.</h1>
      <p>
        Your order <strong>#{order.number}</strong> is confirmed. We’ll deliver
        it to {order.customer.emirate} and collect payment on arrival.
      </p>
      <div className="success-card">
        <PackageCheck size={28} />
        <div>
          <span>Cash due on delivery</span>
          <strong>{formatPriceInAED(order.total)}</strong>
        </div>
        <div>
          <span>Estimated delivery</span>
          <strong>2–4 business days</strong>
        </div>
      </div>
      <button type="button" onClick={onContinueShopping}>Continue shopping</button>
    </main>
  )
}
