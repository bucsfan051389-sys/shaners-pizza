import React, { useEffect } from "react";

export default function OrderModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="order-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-title"
    >
      <div className="order-modal" onClick={(e) => e.stopPropagation()}>
        <button className="order-close" onClick={onClose} aria-label="Close">✕</button>

        <span className="eyebrow" style={{ marginBottom: 16, display: "inline-block" }}>
          <span className="eyebrow-dot"></span> Order Shaner's
        </span>
        <h2 id="order-title" className="h-2" style={{ marginBottom: 12 }}>
          Pickup or delivery?
        </h2>
        <p className="text-muted" style={{ fontSize: 16, marginBottom: 36 }}>
          Same thin crust either way. Pick what works for you.
        </p>

        <div className="order-options">
          <a href="tel:9419272708" className="order-option featured">
            <div className="order-icon">📞</div>
            <div className="order-body">
              <div className="order-label">Call us direct</div>
              <h3>(941) 927-2708</h3>
              <p>Fastest pickup. Ready in 20 to 25 minutes most days.</p>
            </div>
            <span className="order-arrow">→</span>
          </a>

          <a
            href="https://www.bitesquad.com/food/shaners-pizzeria/31057"
            target="_blank"
            rel="noopener noreferrer"
            className="order-option"
          >
            <div className="order-icon">🛵</div>
            <div className="order-body">
              <div className="order-label">Delivery partner</div>
              <h3>BiteSquad</h3>
              <p>Our preferred delivery. Order pizza, wings, hoagies straight to your door.</p>
            </div>
            <span className="order-arrow">↗</span>
          </a>

          <a
            href="https://www.doordash.com/store/shaners-pizza-sarasota"
            target="_blank"
            rel="noopener noreferrer"
            className="order-option"
          >
            <div className="order-icon">🚗</div>
            <div className="order-body">
              <div className="order-label">Delivery partner</div>
              <h3>DoorDash</h3>
              <p>For Sarasota addresses outside the BiteSquad zone.</p>
            </div>
            <span className="order-arrow">↗</span>
          </a>

          <a
            href="https://www.grubhub.com/restaurant/shaners-pizza-6500-superior-ave-sarasota/"
            target="_blank"
            rel="noopener noreferrer"
            className="order-option"
          >
            <div className="order-icon">🥡</div>
            <div className="order-body">
              <div className="order-label">Delivery partner</div>
              <h3>GrubHub</h3>
              <p>Add Shaner's to a multi-stop order. Same menu, same prices.</p>
            </div>
            <span className="order-arrow">↗</span>
          </a>
        </div>

        <div className="order-foot">
          <span>Large group or party? </span>
          <a href="tel:9419272708">Call (941) 927-2708 →</a>
        </div>
      </div>
    </div>
  );
}
