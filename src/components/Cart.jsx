import React, { useState, useMemo } from "react";
import "../css/cart.css";

// d. Cart Value Sorter is implemented here via sortable column headers
// h. Live Stock Keeper - onChange immediately "holds" stock in warehouse
// f. Bundle badges shown when item is part of an active bundle

function Cart({ cart, products, onUpdateQty, onRemoveItem, onAddItem, heldStock, activeBundleItemIds }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || "");

  const cartWithDetails = useMemo(() => {
    return cart.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const lineTotal = product ? product.price * item.qty : 0;
      return { ...item, product, lineTotal };
    });
  }, [cart, products]);

  const sortedCart = useMemo(() => {
    if (!sortConfig.key) return cartWithDetails;
    const sorted = [...cartWithDetails].sort((a, b) => {
      let valA, valB;
      switch (sortConfig.key) {
        case "name":
          valA = a.product?.name || "";
          valB = b.product?.name || "";
          return sortConfig.direction === "asc"
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
        case "price":
          valA = a.product?.price || 0;
          valB = b.product?.price || 0;
          break;
        case "qty":
          valA = a.qty;
          valB = b.qty;
          break;
        case "total":
          valA = a.lineTotal;
          valB = b.lineTotal;
          break;
        default:
          return 0;
      }
      return sortConfig.direction === "asc" ? valA - valB : valB - valA;
    });
    return sorted;
  }, [cartWithDetails, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  const renderArrow = (key) => {
    if (sortConfig.key !== key) return null;
    return <span className="sort-arrow">{sortConfig.direction === "asc" ? "▲" : "▼"}</span>;
  };

  return (
    <div>
      {sortedCart.length === 0 ? (
        <p className="empty-cart">Your cart is empty. Add an item below.</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th onClick={() => handleSort("name")}>Item {renderArrow("name")}</th>
              <th onClick={() => handleSort("price")}>Price {renderArrow("price")}</th>
              <th onClick={() => handleSort("qty")}>Qty {renderArrow("qty")}</th>
              <th onClick={() => handleSort("total")}>Line Total {renderArrow("total")}</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedCart.map((item) => {
              if (!item.product) return null;
              const isBundled = activeBundleItemIds.has(item.productId);
              const stockLeft = item.product.stock;
              const held = heldStock[item.productId] || 0;
              const isLow = stockLeft - held < 5;
              const overStock = item.qty > stockLeft;

              return (
                <tr key={item.productId}>
                  <td>
                    {item.product.name}
                    {isBundled && <span className="bundle-badge">Bundle Active</span>}
                  </td>
                  <td>₹{item.product.price.toFixed(2)}</td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      className={`qty-input ${overStock ? "stock-warning" : ""}`}
                      value={item.qty}
                      onChange={(e) => onUpdateQty(item.productId, Number(e.target.value))}
                    />
                    {overStock && (
                      <span className="stock-tag low">Exceeds available stock!</span>
                    )}
                    {!overStock && held > 0 && (
                      <span className="stock-tag held">{held} held in warehouse</span>
                    )}
                  </td>
                  <td>₹{item.lineTotal.toFixed(2)}</td>
                  <td>
                    {stockLeft} in stock
                    {isLow && <span className="stock-tag low"> (Low stock)</span>}
                  </td>
                  <td className="row-actions">
                    <button onClick={() => onRemoveItem(item.productId)}>Remove</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      <div className="add-item-row">
        <select value={selectedProductId} onChange={(e) => setSelectedProductId(e.target.value)}>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} (₹{p.price.toFixed(2)})
            </option>
          ))}
        </select>
        <button onClick={() => onAddItem(selectedProductId)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default Cart;
