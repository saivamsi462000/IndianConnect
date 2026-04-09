export default function PremiumCheckoutModal({ onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="modal-card premium-modal">
        <div className="modal-header">
          <div>
            <h3>Upgrade to Dating Premium</h3>
            <p className="muted">Unlock premium access for <strong>$9.99/month</strong>.</p>
          </div>
          <button className="ghost-btn" onClick={onClose}>✕</button>
        </div>

        <div className="premium-plan-box">
          <div className="premium-plan-title">Premium Dating Membership</div>
          <div className="premium-plan-price">$9.99 / month</div>
          <div className="premium-plan-features">
            <div>• Better profile visibility</div>
            <div>• Profile highlights</div>
            <div>• Premium matching access</div>
            <div>• End-to-end encrypted conversations</div>
          </div>
        </div>

        <div className="payment-methods">
          <div className="payment-method-title">Choose payment method</div>
          <div className="payment-options">
            <button className="payment-option active">Credit / Debit Card</button>
            <button className="payment-option">Apple Pay</button>
          </div>
          <div className="supported-cards">
            {['Visa', 'Mastercard', 'Discover', 'American Express', 'Chase', 'Chime'].map((item) => (
              <span key={item} className="card-badge">{item}</span>
            ))}
          </div>
          <div className="form-stack">
            <input placeholder="Cardholder Name" />
            <input placeholder="Card Number" />
            <div className="card-row">
              <input placeholder="MM/YY" />
              <input placeholder="CVV" />
            </div>
            <input placeholder="Billing ZIP Code" />
          </div>
          <div className="apple-pay-box">
            <div className="apple-pay-title">Apple Pay</div>
            <p className="muted small">Fast checkout with Apple Pay on supported devices.</p>
            <button className="apple-pay-btn"> Pay</button>
          </div>
        </div>

        <button className="premium-subscribe-btn full-btn">Pay $9.99 and Activate Premium</button>
      </div>
    </div>
  );
}
