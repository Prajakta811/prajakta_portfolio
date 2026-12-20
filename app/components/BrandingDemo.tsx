"use client";

import { useState, type CSSProperties } from "react";

// Made-up brands, just to show how one theme setting changes the whole screen.
const brands = [
  { name: "Juniper", primary: "#b8863c", soft: "#f7efe2" },
  { name: "Northwind", primary: "#2f5d50", soft: "#e7f0ec" },
  { name: "Plum", primary: "#6b3f7d", soft: "#f1e9f4" },
  { name: "Harbor", primary: "#245a8f", soft: "#e6eef7" },
];

export default function BrandingDemo() {
  const [brand, setBrand] = useState(brands[0]);
  const style = { "--brand": brand.primary, "--brand-soft": brand.soft } as CSSProperties;

  return (
    <section className="demo">
      <div className="demo-text">
        <h2>Try the idea yourself</h2>
        <p>
          In the real product, an admin sets a brand&apos;s colours once and every dashboard picks them
          up. This is a tiny version of that. Pick a brand:
        </p>
        <div className="demo-buttons">
          {brands.map((item) => (
            <button
              type="button"
              key={item.name}
              aria-pressed={item.name === brand.name}
              onClick={() => setBrand(item)}
            >
              <span style={{ background: item.primary }} aria-hidden="true" />
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="demo-screen" style={style} aria-label={`${brand.name} sample dashboard`}>
        <div className="demo-bar">
          <strong>{brand.name}</strong>
          <span>Admin</span>
        </div>
        <div className="demo-body">
          <div className="demo-side">
            <span className="active">Dashboard</span>
            <span>Applications</span>
            <span>Wallet</span>
            <span>Settings</span>
          </div>
          <div className="demo-main">
            <p>Welcome back 👋</p>
            <div className="demo-cards">
              <div>
                <small>Collections</small>
                <b>₹2,48,500</b>
              </div>
              <div>
                <small>Transactions</small>
                <b>128</b>
              </div>
            </div>
            <div className="demo-row">
              <span>Sample payout</span>
              <em>Completed</em>
            </div>
            <div className="demo-row">
              <span>Sample transfer</span>
              <em>Processing</em>
            </div>
            <span className="demo-cta">Add funds</span>
          </div>
        </div>
      </div>
    </section>
  );
}
