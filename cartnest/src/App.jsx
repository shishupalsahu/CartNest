
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
  Plus,
  CheckCircle2,
  Package,
} from "lucide-react";
import Bag from "./pages/Bag";
import Coupons from "./pages/Coupons";
import Checkout from "./pages/Checkout";
import "./App.css";

const STORAGE_KEYS = {
  bag: "cartnest_bag",
  wishlist: "cartnest_wishlist",
  coupon: "cartnest_coupon",
};

const getStoredData = (key, fallback) => {
  try {
    const storedData = localStorage.getItem(key);
    return storedData ? JSON.parse(storedData) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key} from LocalStorage:`, error);
    return fallback;
  }
};

const products = [
  { id: 1, brand: "NIKE", name: "Air Max Pulse", category: "Sneakers", price: 4999, mrp: 6999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700", colors: ["#e24a3b", "#222222"], tag: "BESTSELLER" },
  { id: 2, brand: "ADIDAS", name: "Classic Street Runner", category: "Sneakers", price: 3299, mrp: 4999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&sat=-100", colors: ["#d6d1c8", "#222222"], tag: "TRENDING" },
  { id: 3, brand: "PUMA", name: "Retro Suede Classic", category: "Sneakers", price: 2799, mrp: 3999, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=700", colors: ["#c9a17a", "#222222"] },
  { id: 4, brand: "NEW BALANCE", name: "574 Core Edition", category: "Sneakers", price: 5499, mrp: 7999, image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=700", colors: ["#b8b8b8", "#687d99"], tag: "POPULAR" },
  { id: 5, brand: "URBAN MONKEY", name: "Essential Oversized Tee", category: "Clothing", price: 999, mrp: 1499, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700", colors: ["#e7e3dc", "#252525"] },
  { id: 6, brand: "NIKE", name: "Everyday Club Hoodie", category: "Clothing", price: 2499, mrp: 3499, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700", colors: ["#aaa", "#252525"], tag: "NEW DROP" },
  { id: 7, brand: "H&M", name: "Relaxed Fit Shirt", category: "Clothing", price: 1299, mrp: 1999, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700", colors: ["#d4c7b7", "#303030"] },
  { id: 8, brand: "ZARA", name: "Minimal Cargo Pants", category: "Clothing", price: 1899, mrp: 2799, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700", colors: ["#b4a68c", "#222"] },
  { id: 9, brand: "CASIO", name: "Vintage Digital Watch", category: "Accessories", price: 2199, mrp: 2999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700", colors: ["#c7b08a", "#252525"], tag: "STAFF PICK" },
  { id: 10, brand: "FOSSIL", name: "Minimal Leather Watch", category: "Accessories", price: 3999, mrp: 5999, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700", colors: ["#795b46", "#222"] },
  { id: 11, brand: "DAKINE", name: "Everyday Canvas Bag", category: "Accessories", price: 1499, mrp: 2299, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700", colors: ["#c6b49a", "#333"] },
  { id: 12, brand: "RAY-BAN", name: "Classic Frame Shades", category: "Accessories", price: 2999, mrp: 4499, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700", colors: ["#252525", "#806c50"] },
];

const categories = ["All", "Sneakers", "Clothing", "Accessories"];

const formatPrice = (price) =>
  `₹${price.toLocaleString("en-IN")}`;

function App() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  // Restore saved data when the application loads.
  const [bag, setBag] = useState(() =>
    getStoredData(STORAGE_KEYS.bag, [])
  );

  const [wishlist, setWishlist] = useState(() =>
    getStoredData(STORAGE_KEYS.wishlist, [])
  );

  const [appliedCoupon, setAppliedCoupon] = useState(() =>
    getStoredData(STORAGE_KEYS.coupon, null)
  );

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("UK 8");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState("home");
  const [orderDetails, setOrderDetails] = useState(null);

  // Save shopping bag whenever it changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
    } catch (error) {
      console.error("Unable to save shopping bag:", error);
    }
  }, [bag]);

  // Save wishlist whenever it changes.
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.wishlist,
        JSON.stringify(wishlist)
      );
    } catch (error) {
      console.error("Unable to save wishlist:", error);
    }
  }, [wishlist]);

  // Save or remove the applied coupon.
  useEffect(() => {
    try {
      if (appliedCoupon) {
        localStorage.setItem(
          STORAGE_KEYS.coupon,
          JSON.stringify(appliedCoupon)
        );
      } else {
        localStorage.removeItem(STORAGE_KEYS.coupon);
      }
    } catch (error) {
      console.error("Unable to save coupon:", error);
    }
  }, [appliedCoupon]);

  const subtotal = bag.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;

  const discount = appliedCoupon
    ? Math.min(appliedCoupon.discount || 0, subtotal)
    : 0;

  const total = subtotal + shipping - discount;

  // Keep the coupon discount updated when the bag subtotal changes.
  useEffect(() => {
    if (!appliedCoupon) return;

    if (subtotal < appliedCoupon.minOrder) {
      setAppliedCoupon(null);
      return;
    }

    const updatedDiscount =
      appliedCoupon.type === "flat"
        ? Math.min(appliedCoupon.amount, subtotal)
        : Math.min(
            Math.round((subtotal * appliedCoupon.amount) / 100),
            appliedCoupon.maxDiscount ?? Infinity,
            subtotal
          );

    if (updatedDiscount !== appliedCoupon.discount) {
      setAppliedCoupon((current) =>
        current ? { ...current, discount: updatedDiscount } : null
      );
    }
  }, [subtotal, appliedCoupon]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch =
        `${product.name} ${product.brand}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);

    if (sort === "discount") {
      result.sort(
        (a, b) =>
          (b.mrp - b.price) / b.mrp -
          (a.mrp - a.price) / a.mrp
      );
    }

    return result;
  }, [category, sort, search]);

  const bagCount = bag.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const addToBag = () => {
    const existing = bag.find(
      (item) =>
        item.id === selectedProduct.id &&
        item.size === selectedSize
    );

    if (existing) {
      setBag((current) =>
        current.map((item) =>
          item.id === selectedProduct.id &&
          item.size === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setBag((current) => [
        ...current,
        { ...selectedProduct, size: selectedSize, quantity: 1 },
      ]);
    }

    setSelectedProduct(null);
  };

  const updateQuantity = (id, size, change) => {
    setBag((current) =>
      current
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromBag = (id, size) => {
    setBag((current) =>
      current.filter(
        (item) => !(item.id === id && item.size === size)
      )
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const handleApplyCoupon = (coupon) => {
    setAppliedCoupon(coupon);
    setCurrentPage("bag");
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
  };

  const handlePlaceOrder = ({ address, paymentMethod }) => {
    const order = {
      orderId: `CN${Date.now().toString().slice(-8)}`,
      items: bag.map((item) => ({ ...item })),
      address: { ...address },
      paymentMethod,
      couponCode: appliedCoupon?.code || null,
      subtotal,
      shipping,
      discount,
      total,
      orderDate: new Date().toLocaleString("en-IN"),
    };

    setOrderDetails(order);
    setBag([]);
    setAppliedCoupon(null);
    setCurrentPage("success");
  };

  const startShopping = () => {
    setCurrentPage("home");
    setOrderDetails(null);
  };

  return (
    <div className="app-shell">
      <div className="announcement">
        <span>THE EVERYDAY EDIT — NEW SEASON, NEW ENERGY</span>
        <span>FREE SHIPPING ON ORDERS ABOVE ₹999 ↗</span>
      </div>

      <header className="navbar">
        <a
          href="#"
          className="logo"
          onClick={() => setCurrentPage("home")}
        >
          cartnest<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#collection" onClick={() => setCurrentPage("home")}>
            Shop all
          </a>
          <a
            href="#collection"
            onClick={() => {
              setCategory("Sneakers");
              setCurrentPage("home");
            }}
          >
            Sneakers
          </a>
          <a
            href="#collection"
            onClick={() => {
              setCategory("Clothing");
              setCurrentPage("home");
            }}
          >
            Clothing
          </a>
          <a
            href="#collection"
            onClick={() => {
              setCategory("Accessories");
              setCurrentPage("home");
            }}
          >
            Accessories
          </a>
        </nav>

        <div className="nav-actions">
          <label className="search-box">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products"
            />
          </label>

          <button className="icon-button" aria-label="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="count">{wishlist.length}</span>
            )}
          </button>

          <button
            className="bag-button"
            aria-label="Shopping bag"
            onClick={() => setCurrentPage("bag")}
          >
            <ShoppingBag size={19} />
            <span>Bag</span>
            <span className="bag-count">{bagCount}</span>
          </button>
        </div>
      </header>

      {currentPage === "bag" ? (
        <Bag
          bag={bag}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromBag}
          onContinueShopping={() => setCurrentPage("home")}
          onCheckout={() => setCurrentPage("checkout")}
          formatPrice={formatPrice}
          onOpenCoupons={() => setCurrentPage("coupons")}
          appliedCoupon={appliedCoupon}
          onRemoveCoupon={handleRemoveCoupon}
        />
      ) : currentPage === "coupons" ? (
        <Coupons
          subtotal={subtotal}
          onApply={handleApplyCoupon}
          onBack={() => setCurrentPage("bag")}
          appliedCouponCode={appliedCoupon?.code || ""}
          formatPrice={formatPrice}
        />
      ) : currentPage === "checkout" ? (
        <Checkout
          bag={bag}
          subtotal={subtotal}
          shipping={shipping}
          discount={discount}
          total={total}
          appliedCoupon={appliedCoupon}
          formatPrice={formatPrice}
          onBack={() => setCurrentPage("bag")}
          onPlaceOrder={handlePlaceOrder}
        />
      ) : currentPage === "success" && orderDetails ? (
        <main className="order-success-page">
          <div className="order-success-content">
            <CheckCircle2 size={64} strokeWidth={1.5} />
            <span className="eyebrow">ORDER CONFIRMED</span>
            <h1>Thank you for your order<span>!</span></h1>
            <p>
              Your order has been placed successfully.
              This is a demo checkout; no real payment was processed.
            </p>

            <div className="order-number">
              <span>ORDER NUMBER</span>
              <strong>{orderDetails.orderId}</strong>
            </div>

            <div className="success-order-summary">
              <div className="success-summary-heading">
                <Package size={20} />
                <strong>Order summary</strong>
              </div>

              {orderDetails.items.map((item) => (
                <div
                  className="success-order-item"
                  key={`${item.id}-${item.size}`}
                >
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      Size: {item.size} · Qty: {item.quantity}
                    </span>
                  </div>
                  <strong>
                    {formatPrice(item.price * item.quantity)}
                  </strong>
                </div>
              ))}

              <div className="success-total-row">
                <span>Subtotal</span>
                <span>{formatPrice(orderDetails.subtotal)}</span>
              </div>

              <div className="success-total-row">
                <span>Shipping</span>
                <span>
                  {orderDetails.shipping === 0
                    ? "FREE"
                    : formatPrice(orderDetails.shipping)}
                </span>
              </div>

              {orderDetails.discount > 0 && (
                <div className="success-total-row">
                  <span>Coupon discount</span>
                  <span>-{formatPrice(orderDetails.discount)}</span>
                </div>
              )}

              <div className="success-grand-total">
                <strong>Total paid / payable</strong>
                <strong>{formatPrice(orderDetails.total)}</strong>
              </div>
            </div>

            <div className="success-delivery-details">
              <strong>Delivery address</strong>
              <p>
                {orderDetails.address.name}<br />
                {orderDetails.address.line1}
                {orderDetails.address.line2
                  ? `, ${orderDetails.address.line2}`
                  : ""}
                <br />
                {orderDetails.address.city}, {orderDetails.address.state} -{" "}
                {orderDetails.address.pincode}
                <br />
                Phone: {orderDetails.address.phone}
              </p>
              <span>
                Payment method: {orderDetails.paymentMethod.toUpperCase()}
              </span>
            </div>

            <button
              className="checkout-button"
              onClick={startShopping}
            >
              Continue shopping <ArrowRight size={17} />
            </button>
          </div>
        </main>
      ) : (
        <main>
          <section className="hero">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="eyebrow-dot" /> CURATED FOR THE EVERYDAY
              </span>

              <h1>
                Find your<br />next <span>favourite.</span>
              </h1>

              <p>
                Good things, great style. Discover everyday essentials
                that make every day feel a little more you.
              </p>

              <a href="#collection" className="hero-cta">
                Explore collection <ArrowUpRight size={17} />
              </a>

              <div className="hero-note">
                <div className="avatar-stack">
                  <span>J</span><span>A</span><span>M</span>
                </div>
                <span>Loved by 10,000+ happy shoppers</span>
              </div>
            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200"
                alt="Curated fashion collection"
              />
              <div className="hero-image-label">
                <span>THE NEW COLLECTION</span>
                <strong>Less ordinary.<br />More you.</strong>
              </div>
              <div className="hero-image-index">01 / 03</div>
            </div>

            <div className="hero-side-text">
              STYLE IS A WAY TO SAY WHO YOU ARE
            </div>
          </section>

          <section className="collection-section" id="collection">
            <div className="section-heading">
              <div>
                <span className="eyebrow">THE GOOD STUFF</span>
                <h2>Shop the collection<span>.</span></h2>
                <p>Thoughtfully picked. Made for your everyday.</p>
              </div>

              <span className="product-total">
                {filteredProducts.length.toString().padStart(2, "0")} PRODUCTS
              </span>
            </div>

            <div className="filter-toolbar">
              <div className="category-tabs">
                {categories.map((item) => (
                  <button
                    key={item}
                    className={
                      category === item
                        ? "category-tab active"
                        : "category-tab"
                    }
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <label className="sort-select">
                <SlidersHorizontal size={16} />
                <span>Sort by</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="low">Price: Low to high</option>
                  <option value="high">Price: High to low</option>
                  <option value="discount">Biggest discount</option>
                </select>
              </label>
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) => {
                const discount = Math.round(
                  ((product.mrp - product.price) / product.mrp) * 100
                );

                return (
                  <article className="product-card" key={product.id}>
                    <div className="product-image-wrap">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />

                      {product.tag && (
                        <span className="product-tag">{product.tag}</span>
                      )}

                      <span className="discount-tag">
                        {discount}% OFF
                      </span>

                      <button
                        className={
                          wishlist.includes(product.id)
                            ? "wishlist-button liked"
                            : "wishlist-button"
                        }
                        onClick={() => toggleWishlist(product.id)}
                        aria-label="Toggle wishlist"
                      >
                        <Heart
                          size={17}
                          fill={
                            wishlist.includes(product.id)
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>

                      <button
                        className="quick-add"
                        onClick={() => {
                          setSelectedProduct(product);
                          setSelectedSize("UK 8");
                        }}
                      >
                        <Plus size={17} /> Quick add
                      </button>
                    </div>

                    <div className="product-info">
                      <span className="product-brand">{product.brand}</span>
                      <h3>{product.name}</h3>

                      <div className="product-prices">
                        <strong>{formatPrice(product.price)}</strong>
                        <del>{formatPrice(product.mrp)}</del>
                        <span>({discount}% off)</span>
                      </div>

                      <div className="product-colors">
                        {product.colors.map((color) => (
                          <span
                            key={color}
                            style={{ background: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {filteredProducts.length === 0 && (
              <div className="empty-search">
                <Search size={30} />
                <h3>No products found</h3>
                <p>Try another search or explore our full collection.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>

          <section className="bottom-banner">
            <span>GOOD STYLE. GOOD FEELING. GOOD EVERYDAY.</span>
            <strong>Make room for better things.</strong>
            <a href="#collection">
              Find your thing <ArrowRight size={16} />
            </a>
          </section>
        </main>
      )}

      <footer className="footer">
        <a
          href="#"
          className="logo"
          onClick={() => setCurrentPage("home")}
        >
          cartnest<span>.</span>
        </a>
        <span>Made with ❤️ by Shishupal Sahu</span>
        <span>© 2026 CARTNEST. ALL RIGHTS RESERVED.</span>
      </footer>

      {selectedProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="size-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <span className="eyebrow">QUICK ADD</span>
            <h3>{selectedProduct.name}</h3>
            <p>Select your size to add this product to your bag.</p>

            <div className="size-options">
              {["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"].map((size) => (
                <button
                  key={size}
                  className={
                    selectedSize === size
                      ? "size-option selected"
                      : "size-option"
                  }
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>

            <button className="modal-add" onClick={addToBag}>
              Add to bag — {formatPrice(selectedProduct.price)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
