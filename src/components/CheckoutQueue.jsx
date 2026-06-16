import React, { useState } from "react";
import "../css/widgets.css";

// c. Checkout Line Organizer - a FIFO queue that processes checkout
// requests strictly in the order they were submitted.

function CheckoutQueue({ queue, onEnqueue, onProcessNext }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onEnqueue(trimmed);
    setName("");
  };

  return (
    <div>
      <form className="queue-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Customer name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Join Queue</button>
      </form>

      {queue.length === 0 ? (
        <p className="queue-empty">No customers in the checkout queue.</p>
      ) : (
        <ul className="queue-list">
          {queue.map((customer, idx) => (
            <li key={customer.id} className={idx === 0 ? "processing" : ""}>
              <span>
                <span className="queue-position">{idx + 1}</span>
                {customer.name}
                {idx === 0 ? " — now processing" : ""}
              </span>
              {idx === 0 && (
                <button onClick={() => onProcessNext()}>Complete</button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CheckoutQueue;
