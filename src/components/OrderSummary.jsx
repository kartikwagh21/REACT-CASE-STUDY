import React from "react";
import "../css/widgets.css";

// g. Discount Math Safety - calculations are guarded so price never goes
// negative or invalid; a warning is shown if discounts would break the price.

function OrderSummary({ subtotal, appliedCoupons, loyaltyDiscount, bundleDiscount }) {
  let percentTotal = 0;
  let flatTotal = 0;

  appliedCoupons.forEach((c) => {
    if (c.type === "percent") {
      percentTotal += c.value;
    } else {
      flatTotal += c.value;
    }
  });

  if (loyaltyDiscount && loyaltyDiscount.type === "percent") {
    percentTotal += loyaltyDiscount.value;
  } else if (loyaltyDiscount && loyaltyDiscount.type === "flat") {
    flatTotal += loyaltyDiscount.value;
  }

  // Safety cap: percentage discounts cannot exceed 90% combined
  const cappedPercent = Math.min(percentTotal, 90);
  const percentExceeded = percentTotal > 90;

  const afterPercent = subtotal * (1 - cappedPercent / 100);
  const afterBundle = afterPercent - (bundleDiscount || 0);
  const rawTotal = afterBundle - flatTotal;

  // Final safety barrier: never let total go below 0
  const finalTotal = Math.max(rawTotal, 0);
  const floorTriggered = rawTotal < 0;

  return (
    <div>
      <div className="summary-row">
        <span>Subtotal</span>
        <span>₹{subtotal.toFixed(2)}</span>
      </div>

      {cappedPercent > 0 && (
        <div className="summary-row discount">
          <span>Percentage discounts ({cappedPercent}%)</span>
          <span>-₹{(subtotal * (cappedPercent / 100)).toFixed(2)}</span>
        </div>
      )}

      {bundleDiscount > 0 && (
        <div className="summary-row discount">
          <span>Bundle deal savings</span>
          <span>-₹{bundleDiscount.toFixed(2)}</span>
        </div>
      )}

      {flatTotal > 0 && (
        <div className="summary-row discount">
          <span>Flat discounts</span>
          <span>-₹{flatTotal.toFixed(2)}</span>
        </div>
      )}

      <div className="summary-row total">
        <span>Total</span>
        <span>₹{finalTotal.toFixed(2)}</span>
      </div>

      {percentExceeded && (
        <div className="summary-warning">
          Combined percentage discounts exceeded 90% and were capped at 90% to
          keep pricing safe.
        </div>
      )}

      {floorTriggered && (
        <div className="summary-warning">
          Combined discounts exceeded the cart subtotal. The total has been
          set to a safe minimum of ₹0.00 instead of a negative price.
        </div>
      )}
    </div>
  );
}

export default OrderSummary;
