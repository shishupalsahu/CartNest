
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Tag,
  X,
  ChevronRight,
  ShieldCheck,
  Truck,
} from "lucide-react";

import "./Bag.css";

function Bag({
  bag,
  onUpdateQuantity,
  onRemove,
  onContinueShopping,
  onCheckout,
  formatPrice,
  onOpenCoupons,
  appliedCoupon,
  onRemoveCoupon,
}) {
  const subtotal = bag.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;

  const discount = appliedCoupon
    ? Math.min(appliedCoupon.discount || 0, subtotal)
    : 0;

  const total = subtotal + shipping - discount;
  const itemCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="bag-page">
      <button className="back-to-shop" onClick={onContinueShopping}>
        <ArrowLeft size={17} />
        <span>Continue shopping</span>
      </button>

      <div className="bag-heading">
        <span className="eyebrow">YOUR SELECTION</span>
        <h1>Your shopping bag<span>.</span></h1>
        <p>
          {itemCount} {itemCount === 1 ? "item" : "items"} waiting for you
        </p>
      </div>

      {bag.length === 0 ? (
        <div className="bag-empty">
          <div className="bag-empty-icon">
            <ShoppingBag size={38} strokeWidth={1.3} />
          </div>
          <span className="eyebrow">NOTHING HERE YET</span>
          <h2>Your bag is feeling a little light.</h2>
          <p>
            Discover something you'll love and add it to your shopping bag.
          </p>
          <button onClick={onContinueShopping}>
            Explore collection <ChevronRight size={17} />
          </button>
        </div>
      ) : (
        <>
          <div className="bag-layout">
            <section className="bag-items">
              <div className="bag-section-heading">
                <h2>Your items</h2>
                <span>{itemCount} ITEMS</span>
              </div>

              {bag.map((item) => (
                <article
                  className="bag-item"
                  key={`${item.id}-${item.size}`}
                >
                  <div className="bag-product-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="bag-item-details">
                    <span className="product-brand">{item.brand}</span>

                    <h3>{item.name}</h3>

                    <p className="bag-size">Size: {item.size}</p>

                    <strong className="bag-product-price">
                      {formatPrice(item.price)}
                    </strong>

                    <div className="bag-item-actions">
                      <div className="quantity-control">
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.id, item.size, -1)
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            onUpdateQuantity(item.id, item.size, 1)
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() => onRemove(item.id, item.size)}
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </div>

                  <strong className="bag-item-total">
                    {formatPrice(item.price * item.quantity)}
                  </strong>
                </article>
              ))}

              <div className="bag-delivery-info">
                <Truck size={19} />
                <div>
                  <strong>Delivery made easy</strong>
                  <p>Free shipping on orders above ₹999.</p>
                </div>
              </div>
            </section>

            <aside className="bag-summary">
              <span className="eyebrow">YOUR PURCHASE</span>
              <h2>Order summary</h2>

              <div className="coupon-section">
                <div className="coupon-heading">
                  <div className="coupon-icon">
                    <Tag size={17} />
                  </div>
                  <div>
                    <strong>Coupons & Offers</strong>
                    <p>Save more on your order</p>
                  </div>
                </div>

                {appliedCoupon ? (
                  <div className="applied-coupon">
                    <div>
                      <strong>
                        <Tag size={13} /> {appliedCoupon.code}
                      </strong>
                      <p>Coupon applied successfully</p>
                    </div>

                    <button
                      onClick={onRemoveCoupon}
                      aria-label="Remove coupon"
                      title="Remove coupon"
                    >
                      <X size={17} />
                    </button>
                  </div>
                ) : (
                  <button
                    className="apply-coupon-button"
                    onClick={onOpenCoupons}
                  >
                    <span>Apply a coupon code</span>
                    <ChevronRight size={17} />
                  </button>
                )}
              </div>

              <div className="bag-price-breakdown">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                <div className="summary-row">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "free-shipping" : ""}>
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="summary-row coupon-discount">
                    <span>Coupon discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
              </div>

              <div className="summary-divider" />

              <div className="summary-row summary-total">
                <strong>Total amount</strong>
                <strong>{formatPrice(total)}</strong>
              </div>

              <p className="shipping-note">
                {subtotal >= 999
                  ? "You've unlocked free shipping!"
                  : `Add ${formatPrice(999 - subtotal)} more for free shipping.`}
              </p>

              <button
                className="checkout-button"
                onClick={onCheckout}
                disabled={bag.length === 0}
              >
                Continue to checkout
                <ChevronRight size={18} />
              </button>

              <div className="checkout-note">
                <ShieldCheck size={15} />
                <span>Safe & secure demo checkout</span>
              </div>

              <div className="bag-payment-note">
                <span>Simple shopping.</span>
                <span>Hassle-free experience.</span>
              </div>
            </aside>
          </div>
        </>
      )}
    </main>
  );
}

export default Bag;
