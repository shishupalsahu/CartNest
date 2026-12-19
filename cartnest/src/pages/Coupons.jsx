
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Tag,
  LockKeyhole,
  TicketPercent,
} from "lucide-react";
import "./Coupons.css";

const coupons = [
  {
    code: "CART200",
    title: "Flat ₹200 off",
    description: "Get an instant ₹200 discount on your order.",
    type: "flat",
    amount: 200,
    minOrder: 999,
    expiry: "31 Dec 2026",
  },
  {
    code: "STYLE15",
    title: "15% off up to ₹300",
    description: "Save 15% on your favourite fashion essentials.",
    type: "percentage",
    amount: 15,
    maxDiscount: 300,
    minOrder: 1499,
    expiry: "31 Dec 2026",
  },
  {
    code: "FIRST100",
    title: "Flat ₹100 off",
    description: "A little something extra for your first order.",
    type: "flat",
    amount: 100,
    minOrder: 499,
    expiry: "31 Dec 2026",
  },
  {
    code: "EXTRA15",
    title: "Extra 15% off",
    description: "Enjoy 15% off up to ₹300 on eligible orders.",
    type: "percentage",
    amount: 15,
    maxDiscount: 300,
    minOrder: 2499,
    expiry: "31 Dec 2026",
  },
  {
    code: "BIG300",
    title: "Flat ₹300 off",
    description: "Get ₹300 off on orders above ₹3,999.",
    type: "flat",
    amount: 300,
    minOrder: 3999,
    expiry: "31 Dec 2026",
  },
];

function Coupons({
  subtotal,
  onApply,
  onBack,
  appliedCouponCode,
  formatPrice,
}) {
  const [couponInput, setCouponInput] = useState("");
  const [error, setError] = useState("");

  const availableCoupons = useMemo(
    () => coupons.filter((coupon) => subtotal >= coupon.minOrder),
    [subtotal]
  );

  const unavailableCoupons = useMemo(
    () => coupons.filter((coupon) => subtotal < coupon.minOrder),
    [subtotal]
  );

  const getDiscount = (coupon) => {
    if (coupon.type === "flat") {
      return Math.min(coupon.amount, subtotal);
    }

    return Math.min(
      Math.round((subtotal * coupon.amount) / 100),
      coupon.maxDiscount,
      subtotal
    );
  };

  const applyCoupon = (coupon) => {
    if (subtotal < coupon.minOrder) {
      setError(
        `Add ${formatPrice(coupon.minOrder - subtotal)} more to use this coupon.`
      );
      return;
    }

    onApply({
      ...coupon,
      discount: getDiscount(coupon),
    });
  };

  const handleManualApply = () => {
    const code = couponInput.trim().toUpperCase();

    if (!code) {
      setError("Please enter a coupon code.");
      return;
    }

    const coupon = coupons.find((item) => item.code === code);

    if (!coupon) {
      setError("Invalid coupon code. Please try another code.");
      return;
    }

    if (subtotal < coupon.minOrder) {
      setError(
        `This coupon requires a minimum order of ${formatPrice(coupon.minOrder)}. Add ${formatPrice(coupon.minOrder - subtotal)} more.`
      );
      return;
    }

    applyCoupon(coupon);
  };

  const renderCoupon = (coupon, unavailable = false) => (
    <article className="coupon-card" key={coupon.code}>
      <div className="coupon-card-top">
        <div className="coupon-icon">
          <TicketPercent size={25} />
        </div>

        <div className="coupon-main-info">
          <span className="coupon-code">{coupon.code}</span>
          <h3>{coupon.title}</h3>
          <p>{coupon.description}</p>
        </div>

        {appliedCouponCode === coupon.code && (
          <span className="coupon-applied">
            <CheckCircle2 size={15} /> Applied
          </span>
        )}
      </div>

      <div className="coupon-card-bottom">
        <div>
          <span>Minimum order: {formatPrice(coupon.minOrder)}</span>
          <span>Expires: {coupon.expiry}</span>
          {unavailable && (
            <span className="coupon-unavailable-reason">
              <LockKeyhole size={13} />
              Add {formatPrice(coupon.minOrder - subtotal)} more to unlock
            </span>
          )}
        </div>

        <button
          disabled={unavailable || appliedCouponCode === coupon.code}
          onClick={() => applyCoupon(coupon)}
        >
          {appliedCouponCode === coupon.code
            ? "Applied"
            : unavailable
              ? "Unavailable"
              : "Apply"}
        </button>
      </div>
    </article>
  );

  return (
    <main className="coupons-page">
      <button className="coupons-back" onClick={onBack}>
        <ArrowLeft size={17} /> Back to bag
      </button>

      <div className="coupons-heading">
        <span className="eyebrow">A LITTLE EXTRA FOR YOU</span>
        <h1>Offers & Coupons<span>.</span></h1>
        <p>Make your shopping experience even better with these offers.</p>
      </div>

      <section className="coupon-manual">
        <div className="coupon-manual-icon">
          <Tag size={22} />
        </div>

        <div className="coupon-manual-content">
          <h2>Have a coupon code?</h2>
          <p>Enter your code below to unlock your savings.</p>

          <div className="coupon-input-row">
            <input
              value={couponInput}
              onChange={(e) => {
                setCouponInput(e.target.value.toUpperCase());
                setError("");
              }}
              placeholder="Enter coupon code"
            />

            <button onClick={handleManualApply}>
              Apply code
            </button>
          </div>

          {error && <p className="coupon-error">{error}</p>}
        </div>
      </section>

      {appliedCouponCode && (
        <div className="coupon-currently-applied">
          <CheckCircle2 size={18} />
          Coupon {appliedCouponCode} is currently applied.
        </div>
      )}

      <section className="coupon-list-section">
        <div className="coupon-section-heading">
          <div>
            <span className="eyebrow">READY TO USE</span>
            <h2>Available offers</h2>
          </div>
          <span>{availableCoupons.length} offers</span>
        </div>

        {availableCoupons.length > 0 ? (
          <div className="coupon-list">
            {availableCoupons.map((coupon) => renderCoupon(coupon))}
          </div>
        ) : (
          <p className="coupon-empty">
            No coupons are available for your current order.
          </p>
        )}
      </section>

      <section className="coupon-list-section unavailable-section">
        <div className="coupon-section-heading">
          <div>
            <span className="eyebrow">MORE SAVINGS AWAIT</span>
            <h2>Unavailable offers</h2>
          </div>
          <span>{unavailableCoupons.length} offers</span>
        </div>

        {unavailableCoupons.length > 0 ? (
          <div className="coupon-list">
            {unavailableCoupons.map((coupon) =>
              renderCoupon(coupon, true)
            )}
          </div>
        ) : (
          <p className="coupon-empty">
            Great! You've unlocked all available offers.
          </p>
        )}
      </section>
    </main>
  );
}

export default Coupons;
