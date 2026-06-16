import React from "react";
import "../css/coupon.css";

function AppliedCoupons({ coupons, onRemove }) {
  if (coupons.length === 0) return null;

  return (
    <div className="applied-coupons">
      {coupons.map((c) => (
        <div className="coupon-chip" key={c.code}>
          <span>
            {c.code} ({c.type === "percent" ? `${c.value}%` : `₹${c.value}`})
          </span>
          <button onClick={() => onRemove(c.code)} aria-label={`Remove ${c.code}`}>
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

export default AppliedCoupons;
