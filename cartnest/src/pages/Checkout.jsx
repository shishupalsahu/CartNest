
import { useState } from "react";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Smartphone,
  Banknote,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";
import "./Checkout.css";

function Checkout({
  bag,
  subtotal,
  shipping,
  discount,
  total,
  appliedCoupon,
  formatPrice,
  onBack,
  onPlaceOrder,
}) {
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    email: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setAddress((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!address.name.trim()) newErrors.name = "Full name is required.";
    if (!/^[6-9]\d{9}$/.test(address.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!address.line1.trim()) newErrors.line1 = "Address is required.";
    if (!address.city.trim()) newErrors.city = "City is required.";
    if (!address.state.trim()) newErrors.state = "State is required.";
    if (!/^\d{6}$/.test(address.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit PIN code.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    onPlaceOrder({
      address,
      paymentMethod,
    });
  };

  return (
    <main className="checkout-page">
      <button className="checkout-back" onClick={onBack}>
        <ArrowLeft size={17} /> Back to bag
      </button>

      <div className="checkout-heading">
        <span className="eyebrow">ALMOST YOURS</span>
        <h1>Checkout<span>.</span></h1>
        <p>Just a few details and your order is on its way.</p>
      </div>

      <form className="checkout-layout" onSubmit={handleSubmit}>
        <section className="checkout-form-section">
          <div className="checkout-card">
            <div className="checkout-section-title">
              <span className="checkout-icon"><MapPin size={19} /></span>
              <div>
                <h2>Delivery details</h2>
                <p>Where should we deliver your order?</p>
              </div>
            </div>

            <div className="checkout-fields">
              <label className="checkout-field">
                Full name *
                <input
                  name="name"
                  value={address.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
                {errors.name && <small>{errors.name}</small>}
              </label>

              <div className="checkout-field-row">
                <label className="checkout-field">
                  Mobile number *
                  <input
                    name="phone"
                    type="tel"
                    maxLength="10"
                    value={address.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                  />
                  {errors.phone && <small>{errors.phone}</small>}
                </label>

                <label className="checkout-field">
                  Email address *
                  <input
                    name="email"
                    type="email"
                    value={address.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                  {errors.email && <small>{errors.email}</small>}
                </label>
              </div>

              <label className="checkout-field">
                Address line 1 *
                <input
                  name="line1"
                  value={address.line1}
                  onChange={handleChange}
                  placeholder="House number, street, area"
                />
                {errors.line1 && <small>{errors.line1}</small>}
              </label>

              <label className="checkout-field">
                Address line 2
                <input
                  name="line2"
                  value={address.line2}
                  onChange={handleChange}
                  placeholder="Landmark (optional)"
                />
              </label>

              <div className="checkout-field-row">
                <label className="checkout-field">
                  City *
                  <input
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    placeholder="City"
                  />
                  {errors.city && <small>{errors.city}</small>}
                </label>

                <label className="checkout-field">
                  State *
                  <input
                    name="state"
                    value={address.state}
                    onChange={handleChange}
                    placeholder="State"
                  />
                  {errors.state && <small>{errors.state}</small>}
                </label>

                <label className="checkout-field">
                  PIN code *
                  <input
                    name="pincode"
                    type="text"
                    maxLength="6"
                    value={address.pincode}
                    onChange={handleChange}
                    placeholder="6-digit PIN"
                  />
                  {errors.pincode && <small>{errors.pincode}</small>}
                </label>
              </div>
            </div>
          </div>

          <div className="checkout-card">
            <div className="checkout-section-title">
              <span className="checkout-icon"><CreditCard size={19} /></span>
              <div>
                <h2>Payment method</h2>
                <p>Choose how you'd like to pay.</p>
              </div>
            </div>

            <div className="payment-options">
              <label className={paymentMethod === "upi" ? "payment-option selected" : "payment-option"}>
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <Smartphone size={21} />
                <span>
                  <strong>UPI</strong>
                  <small>Google Pay, PhonePe, Paytm</small>
                </span>
              </label>

              <label className={paymentMethod === "card" ? "payment-option selected" : "payment-option"}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <CreditCard size={21} />
                <span>
                  <strong>Credit / Debit Card</strong>
                  <small>Visa, Mastercard, RuPay</small>
                </span>
              </label>

              <label className={paymentMethod === "cod" ? "payment-option selected" : "payment-option"}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <Banknote size={21} />
                <span>
                  <strong>Cash on Delivery</strong>
                  <small>Pay when your order arrives</small>
                </span>
              </label>
            </div>
          </div>
        </section>

        <aside className="checkout-order-card">
          <span className="eyebrow">YOUR PURCHASE</span>
          <h2>Order summary</h2>

          <div className="checkout-products">
            {bag.map((item) => (
              <div className="checkout-product" key={`${item.id}-${item.size}`}>
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.brand} · Size {item.size}</span>
                  <span>Qty: {item.quantity}</span>
                </div>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </div>
            ))}
          </div>

          {appliedCoupon && (
            <div className="checkout-coupon">
              <PackageCheck size={16} />
              <span>{appliedCoupon.code} applied</span>
            </div>
          )}

          <div className="checkout-price-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="checkout-price-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
          </div>

          {discount > 0 && (
            <div className="checkout-price-row checkout-savings">
              <span>Coupon discount</span>
              <span>-{formatPrice(discount)}</span>
            </div>
          )}

          <div className="checkout-total-row">
            <strong>Total payable</strong>
            <strong>{formatPrice(total)}</strong>
          </div>

          <button className="place-order-button" type="submit">
            Place order · {formatPrice(total)}
          </button>

          <div className="checkout-trust">
            <ShieldCheck size={17} />
            <span>Safe and secure mock checkout</span>
          </div>

          <p className="checkout-disclaimer">
            This is a demo checkout. No real payment will be collected.
          </p>
        </aside>
      </form>
    </main>
  );
}

export default Checkout;
