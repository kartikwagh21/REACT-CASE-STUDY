import React from "react";
import "../css/widgets.css";

// b. Cart Change History - records every add/remove/qty change, allows
// undo and reverting to a previous state via the history stack.

function CartHistory({ history, currentIndex, onUndo, onRedo, onJumpTo }) {
  return (
    <div>
      <div className="history-controls">
        <button onClick={onUndo} disabled={currentIndex <= 0}>
          ⟲ Undo
        </button>
        <button onClick={onRedo} disabled={currentIndex >= history.length - 1}>
          ⟳ Redo
        </button>
      </div>
      <ul className="history-list">
        {history.map((entry, idx) => (
          <li
            key={idx}
            className={idx === currentIndex ? "current" : ""}
            onClick={() => onJumpTo(idx)}
            style={{ cursor: "pointer" }}
          >
            {idx === 0 ? "Initial state" : entry.label}
            {idx === currentIndex && "  (current)"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CartHistory;
