
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

function Bag({ bag, onUpdateQuantity, onRemove, onContinueShopping, formatPrice }) {
  const subtotal = bag.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;
  const itemCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="bag-page">
      <button className="back-to-shop" onClick={onContinueShopping}>
        <ArrowLeft size={17} /> Continue shopping
      </button>

      <div className="bag-heading">
        <span className="eyebrow">YOUR SELECTION</span>
        <h1>Your shopping bag<span>.</span></h1>
        <p>{itemCount} {itemCount === 1 ? "item" : "items"} in your bag</p>
      </div>

      {bag.length === 0 ? (
        <div className="bag-empty">
          <ShoppingBag size={42} strokeWidth={1.3} />
          <h2>Your bag is feeling a little light.</h2>
          <p>Discover something you'll love and add it to your bag.</p>
          <button onClick={onContinueShopping}>Explore collection</button>
        </div>
      ) : (
        <div className="bag-layout">
          <section className="bag-items">
            {bag.map((item) => (
              <article className="bag-item" key={`${item.id}-${item.size}`}>
                <img src={item.image} alt={item.name} />

                <div className="bag-item-details">
                  <span className="product-brand">{item.brand}</span>
                  <h3>{item.name}</h3>
                  <p>Size: {item.size}</p>
                  <strong>{formatPrice(item.price)}</strong>

                  <div className="bag-item-actions">
                    <div className="quantity-control">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.size, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.size, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      className="remove-item"
                      onClick={() => onRemove(item.id, item.size)}
                    >
                      <Trash2 size={15} /> Remove
                    </button>
                  </div>
                </div>

                <strong className="bag-item-total">
                  {formatPrice(item.price * item.quantity)}
                </strong>
              </article>
            ))}
          </section>

          <aside className="bag-summary">
            <span className="eyebrow">ORDER SUMMARY</span>
            <h2>Order details</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
            </div>

            <div className="summary-divider" />

            <div className="summary-row summary-total">
              <strong>Total</strong>
              <strong>{formatPrice(total)}</strong>
            </div>

            <p className="shipping-note">
              {subtotal >= 999
                ? "You've unlocked free shipping!"
                : `Add ${formatPrice(999 - subtotal)} more for free shipping.`}
            </p>

            <button className="checkout-button" disabled>
              Continue to checkout
            </button>

            <p className="checkout-note">Secure checkout · Easy returns</p>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Bag;
