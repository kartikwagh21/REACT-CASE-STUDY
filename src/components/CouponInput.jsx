import React, { useState, useMemo, useRef, useEffect } from "react";
import { COUPONS } from "../data/mockData";
import "../css/coupon.css";

// a. Smart Discount Code Input - search box with type-ahead suggestions

function CouponInput({ onApplyCoupon, appliedCodes, feedback }) {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef(null);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.trim().toUpperCase();
    return COUPONS.filter(
      (c) => c.code.includes(q) && !appliedCodes.includes(c.code)
    ).slice(0, 6);
  }, [query, appliedCodes]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code) => {
    onApplyCoupon(code);
    setQuery("");
    setShowSuggestions(false);
    setActiveIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) {
      if (e.key === "Enter") {
        onApplyCoupon(query.trim().toUpperCase());
        setQuery("");
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0) {
        handleSelect(suggestions[activeIndex].code);
      } else {
        onApplyCoupon(query.trim().toUpperCase());
        setQuery("");
        setShowSuggestions(false);
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  return (
    <div className="coupon-input-wrapper" ref={wrapperRef}>
      <input
        type="text"
        className="coupon-input"
        placeholder="Enter or search a discount code (e.g. SAVE10)"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setShowSuggestions(true);
          setActiveIndex(-1);
        }}
        onFocus={() => setShowSuggestions(true)}
        onKeyDown={handleKeyDown}
      />
      {showSuggestions && suggestions.length > 0 && (
        <ul className="suggestions-list">
          {suggestions.map((c, idx) => (
            <li
              key={c.code}
              className={`suggestion-item ${idx === activeIndex ? "active" : ""}`}
              onMouseDown={() => handleSelect(c.code)}
            >
              <span className="suggestion-code">{c.code}</span>
              <span className="suggestion-desc">{c.description}</span>
            </li>
          ))}
        </ul>
      )}
      {feedback && (
        <p className={`coupon-feedback ${feedback.type}`}>{feedback.message}</p>
      )}
    </div>
  );
}

export default CouponInput;
