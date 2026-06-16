import React, { useState, useMemo, useCallback } from "react";
import Cart from "./components/Cart";
import CouponInput from "./components/CouponInput";
import AppliedCoupons from "./components/AppliedCoupons";
import OrderSummary from "./components/OrderSummary";
import ErrorBoundary from "./components/ErrorBoundary";
import CartHistory from "./components/CartHistory";
import CheckoutQueue from "./components/CheckoutQueue";
import LoyaltyChecker from "./components/LoyaltyChecker";
import { PRODUCTS, COUPONS, BUNDLES } from "./data/mockData";
import "./css/global.css";

const INITIAL_CART = [
  { productId: "p1", qty: 1 },
  { productId: "p2", qty: 1 },
];

function App() {
  // ----- b. Cart Change History (undo/redo via state history stack) -----
  const [history, setHistory] = useState([{ cart: INITIAL_CART, label: "Initial state" }]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const cart = history[historyIndex].cart;

  // ----- Coupons -----
  const [appliedCodes, setAppliedCodes] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [loyaltyDiscount, setLoyaltyDiscount] = useState(null);

  // ----- h. Live Stock Keeper -----
  // Tracks quantities "held" in the warehouse as the user types in the cart
  const [heldStock, setHeldStock] = useState({});

  // ----- c. Checkout Line Organizer (FIFO queue) -----
  const [queue, setQueue] = useState([]);
  const [queueCounter, setQueueCounter] = useState(1);

  // Push a new cart state onto the history stack
  const pushHistory = useCallback(
    (newCart, label) => {
      setHistory((prev) => {
        const truncated = prev.slice(0, historyIndex + 1);
        return [...truncated, { cart: newCart, label }];
      });
      setHistoryIndex((prev) => prev + 1);
    },
    [historyIndex]
  );

  // ----- Cart actions -----
  const handleAddItem = (productId) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const existing = cart.find((item) => item.productId === productId);
    let newCart;
    if (existing) {
      newCart = cart.map((item) =>
        item.productId === productId ? { ...item, qty: item.qty + 1 } : item
      );
    } else {
      newCart = [...cart, { productId, qty: 1 }];
    }
    pushHistory(newCart, `Added "${product?.name}" to cart`);
  };

  const handleRemoveItem = (productId) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const newCart = cart.filter((item) => item.productId !== productId);
    pushHistory(newCart, `Removed "${product?.name}" from cart`);
  };

  const handleUpdateQty = (productId, qty) => {
    const safeQty = Number.isFinite(qty) && qty >= 0 ? qty : 0;
    const product = PRODUCTS.find((p) => p.id === productId);

    // h. Live Stock Keeper - immediately update "held" stock as user types
    setHeldStock((prev) => ({ ...prev, [productId]: safeQty }));

    const newCart = cart.map((item) =>
      item.productId === productId ? { ...item, qty: safeQty } : item
    );
    pushHistory(newCart, `Changed "${product?.name}" quantity to ${safeQty}`);
  };

  // ----- b. Undo / Redo -----
  const handleUndo = () => {
    if (historyIndex > 0) setHistoryIndex(historyIndex - 1);
  };
  const handleRedo = () => {
    if (historyIndex < history.length - 1) setHistoryIndex(historyIndex + 1);
  };
  const handleJumpTo = (idx) => {
    setHistoryIndex(idx);
  };

  // ----- a. Coupon application -----
  const handleApplyCoupon = (code) => {
    if (!code) return;
    if (appliedCodes.includes(code)) {
      setFeedback({ type: "error", message: `Coupon "${code}" is already applied.` });
      return;
    }
    const coupon = COUPONS.find((c) => c.code === code);
    if (!coupon) {
      setFeedback({ type: "error", message: `"${code}" is not a valid discount code.` });
      return;
    }
    setAppliedCodes((prev) => [...prev, code]);
    setFeedback({ type: "success", message: `Coupon "${code}" applied successfully.` });
  };

  const handleRemoveCoupon = (code) => {
    setAppliedCodes((prev) => prev.filter((c) => c !== code));
    setFeedback(null);
  };

  const handleApplyVoucher = (voucherCode) => {
    // Treat loyalty vouchers as a percent/flat discount based on naming
    if (voucherCode.includes("GOLD")) {
      setLoyaltyDiscount({ type: "percent", value: 15, label: voucherCode });
    } else if (voucherCode.includes("SILVER")) {
      setLoyaltyDiscount({ type: "flat", value: 415, label: voucherCode });
    } else if (voucherCode.includes("PLAT")) {
      setLoyaltyDiscount({ type: "percent", value: 25, label: voucherCode });
    }
    setFeedback({ type: "success", message: `Loyalty voucher "${voucherCode}" applied.` });
  };

  // ----- c. Checkout queue actions -----
  const handleEnqueue = (name) => {
    setQueue((prev) => [...prev, { id: queueCounter, name }]);
    setQueueCounter((prev) => prev + 1);
  };
  const handleProcessNext = () => {
    setQueue((prev) => prev.slice(1));
  };

  // ----- f. Bundle Deal Center -----
  const { bundleDiscount, activeBundleItemIds } = useMemo(() => {
    let totalBundleDiscount = 0;
    const activeIds = new Set();

    BUNDLES.forEach((bundle) => {
      const cartProductIds = cart.map((item) => item.productId);
      const allPresent = bundle.requiredItems.every((id) => cartProductIds.includes(id));
      if (allPresent) {
        bundle.requiredItems.forEach((id) => {
          const item = cart.find((c) => c.productId === id);
          const product = PRODUCTS.find((p) => p.id === id);
          if (item && product) {
            const lineTotal = product.price * item.qty;
            totalBundleDiscount += lineTotal * (bundle.discountPercent / 100);
            activeIds.add(id);
          }
        });
      }
    });

    return { bundleDiscount: totalBundleDiscount, activeBundleItemIds: activeIds };
  }, [cart]);

  // ----- Subtotal -----
  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }, [cart]);

  const appliedCoupons = appliedCodes
    .map((code) => COUPONS.find((c) => c.code === code))
    .filter(Boolean);

  // Active bundles list for display
  const activeBundles = BUNDLES.filter((bundle) => {
    const cartProductIds = cart.map((item) => item.productId);
    return bundle.requiredItems.every((id) => cartProductIds.includes(id));
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>CouponStacker</h1>
        <p>Stack discounts, manage your cart, and check out safely.</p>
      </header>

      <div className="layout-grid">
        {/* LEFT COLUMN */}
        <div>
          <div className="section-card">
            <h2>Shopping Cart</h2>
            <Cart
              cart={cart}
              products={PRODUCTS}
              onUpdateQty={handleUpdateQty}
              onRemoveItem={handleRemoveItem}
              onAddItem={handleAddItem}
              heldStock={heldStock}
              activeBundleItemIds={activeBundleItemIds}
            />
          </div>

          <div className="section-card">
            <h2>Discount Codes</h2>
            <CouponInput
              onApplyCoupon={handleApplyCoupon}
              appliedCodes={appliedCodes}
              feedback={feedback}
            />
            <AppliedCoupons coupons={appliedCoupons} onRemove={handleRemoveCoupon} />
          </div>

          <div className="section-card">
            <h2>Bundle Deal Center</h2>
            {activeBundles.length === 0 ? (
              <p style={{ color: "#9ca3af", fontSize: "13px" }}>
                No bundle deals active. Add the required items to unlock bundle savings.
              </p>
            ) : (
              activeBundles.map((bundle) => (
                <div key={bundle.id} className="summary-row discount">
                  <span>
                    <strong>{bundle.name}</strong> — {bundle.description}
                  </span>
                  <span>-{bundle.discountPercent}%</span>
                </div>
              ))
            )}
            <div style={{ marginTop: "10px", fontSize: "12px", color: "#6b7280" }}>
              Available bundles:
              <ul style={{ marginTop: "6px", paddingLeft: "18px" }}>
                {BUNDLES.map((b) => (
                  <li key={b.id}>{b.description}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="section-card">
            <h2>Loyalty Checker</h2>
            <LoyaltyChecker onApplyVoucher={handleApplyVoucher} />
            {loyaltyDiscount && (
              <div className="coupon-feedback success" style={{ marginTop: "8px" }}>
                Active loyalty discount: {loyaltyDiscount.label} (
                {loyaltyDiscount.type === "percent"
                  ? `${loyaltyDiscount.value}%`
                  : `₹${loyaltyDiscount.value}`}{" "}
                off)
              </div>
            )}
          </div>

          <div className="section-card">
            <h2>Checkout Line Organizer</h2>
            <CheckoutQueue
              queue={queue}
              onEnqueue={handleEnqueue}
              onProcessNext={handleProcessNext}
            />
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div>
          <div className="section-card">
            <h2>Order Summary</h2>
            <ErrorBoundary>
              <OrderSummary
                subtotal={subtotal}
                appliedCoupons={appliedCoupons}
                loyaltyDiscount={loyaltyDiscount}
                bundleDiscount={bundleDiscount}
              />
            </ErrorBoundary>
          </div>

          <div className="section-card">
            <h2>Cart Change History</h2>
            <CartHistory
              history={history}
              currentIndex={historyIndex}
              onUndo={handleUndo}
              onRedo={handleRedo}
              onJumpTo={handleJumpTo}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
