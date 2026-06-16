import React, { useState } from "react";
import { LOYALTY_MEMBERS } from "../data/mockData";
import "../css/widgets.css";

// d. Loyalty Checker - instant lookup (O(1)) using an object/hash map
// to verify loyalty program eligibility and vouchers.

function LoyaltyChecker({ onApplyVoucher }) {
  const [customerId, setCustomerId] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = (e) => {
    e.preventDefault();
    const id = customerId.trim().toUpperCase();
    if (!id) return;
    const record = LOYALTY_MEMBERS[id];
    if (record) {
      setResult({ ...record, id, found: true });
    } else {
      setResult({ found: false, id });
    }
  };

  let resultClass = "idle";
  if (result) {
    resultClass = result.found && result.eligible ? "eligible" : "not-eligible";
  }

  return (
    <div>
      <form className="loyalty-form" onSubmit={handleCheck}>
        <input
          type="text"
          placeholder="Customer ID (e.g. CUST1001)"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        />
        <button type="submit">Check</button>
      </form>

      <div className={`loyalty-result ${resultClass}`}>
        {!result && "Enter a customer ID to check loyalty eligibility."}
        {result && !result.found && `No record found for "${result.id}".`}
        {result && result.found && result.eligible && (
          <span>
            ✅ {result.id} is a <strong>{result.tier}</strong> member and eligible
            for loyalty discounts.{" "}
            {result.voucher && (
              <button onClick={() => onApplyVoucher(result.voucher)} style={{ marginLeft: 8 }}>
                Apply Voucher
              </button>
            )}
          </span>
        )}
        {result && result.found && !result.eligible && (
          <span>❌ {result.id} is not eligible for loyalty discounts.</span>
        )}
      </div>
    </div>
  );
}

export default LoyaltyChecker;
