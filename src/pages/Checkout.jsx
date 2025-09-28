import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart, SIZE_OPTIONS, FRAME_OPTIONS } from "../context/CartContext";
import { db, auth } from "../services/firebaseConfig";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export default function Checkout({ user }) {
  const { items, updateQty, updateOptions, removeItem, totals, clear, lineTotals } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "Canada",
    payment: "cod", // Cash on Delivery only
  });

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat("en-CA", {
        style: "currency",
        currency: "CAD",
        maximumFractionDigits: 0,
      }),
    []
  );

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  if (items.length === 0) {
    return (
      <section className="container checkout">
        <h2>Checkout</h2>
        <p>Your cart is empty.</p>
      </section>
    );
  }

  function applyCoupon(e) {
    e.preventDefault();
    const code = coupon.trim().toUpperCase();

    if (code === "NATURE20") {
      setDiscount(Math.round(totals.subtotal * 0.2));
      setCouponMessage("20% OFF applied successfully!");
    } else if (code === "FREESHIP") {
      setDiscount(10); // Example: Flat $10 off for free shipping equivalent
      setCouponMessage("Free Shipping applied!");
    } else {
      setDiscount(0);
      setCouponMessage("Invalid coupon code.");
    }
  }

  async function onSubmit(e) {
    e.preventDefault();

    // Prepare order payload
    const orderItems = items.map((i) => {
      const { unit, line } = lineTotals(i);
      return {
        id: i.id,
        title: i.title,
        basePrice: i.price,
        qty: i.qty,
        options: i.options,
        unitPriceFinal: Math.round(unit),
        lineTotal: Math.round(line),
        thumb: i.thumb,
      };
    });

    const order = {
      userId: auth.currentUser?.uid || null,
      customer: {
        name: form.name,
        email: form.email,
        phone: form.phone,
      },
      shippingAddress: {
        address1: form.address1,
        address2: form.address2,
        city: form.city,
        state: form.state,
        postalCode: form.postalCode,
        country: form.country,
      },
      payment: {
        method: "Cash on Delivery",
        status: "Pending",
      },
      items: orderItems,
      currency: "CAD",
      totals: {
        subtotal: Math.round(totals.subtotal),
        discount: discount,
        tax: 0,
        shipping: 0,
        grandTotal: Math.round(totals.subtotal - discount),
      },
      status: "placed",
      createdAt: serverTimestamp(),
    };

    try {
      const ref = await addDoc(collection(db, "orders"), order);
      clear();
      navigate("/order-success", {
        replace: true,
        state: {
          orderId: ref.id,
          orderSummary: {
            ...order,
            createdAt: new Date().toISOString(),
          },
        },
      });
    } catch (err) {
      console.error("Order placement error:", err);
      alert("Sorry, something went wrong placing your order. Please try again.");
    }
  }

  return (
    <section className="container checkout">
      <h2>Checkout</h2>

      <div className="checkout-grid">
        {/* Items */}
        <div className="checkout-items">
          <ul className="cart-list cart-list-lg">
            {items.map((i) => {
              const size = SIZE_OPTIONS.find((s) => s.id === i.options.size) || SIZE_OPTIONS[1];
              const frame = FRAME_OPTIONS.find((f) => f.id === i.options.frame) || FRAME_OPTIONS[0];
              const { unit, line } = lineTotals(i);
              return (
                <li key={i.id} className="cart-item">
                  <img src={i.thumb} alt={i.title} />
                  <div className="cart-meta">
                    <div className="cart-title">{i.title}</div>

                    <div className="cart-config">
                      <label>
                        Size
                        <select
                          value={i.options.size}
                          onChange={(e) => updateOptions(i.id, { size: e.target.value })}
                        >
                          {SIZE_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label>
                        Frame
                        <select
                          value={i.options.frame}
                          onChange={(e) => updateOptions(i.id, { frame: e.target.value })}
                        >
                          {FRAME_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="cart-price">
                      Unit: {formatter.format(unit)} &nbsp;|&nbsp; Line:{" "}
                      <strong>{formatter.format(line)}</strong>
                    </div>

                    <div className="cart-qty">
                      <label className="visually-hidden" htmlFor={`qty-${i.id}`}>
                        Quantity
                      </label>
                      <input
                        id={`qty-${i.id}`}
                        type="number"
                        min="1"
                        value={i.qty}
                        onChange={(e) => updateQty(i.id, e.target.value)}
                      />
                      <button className="cart-remove" onClick={() => removeItem(i.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Summary + Form */}
        <div className="checkout-summary">
          <div className="summary-card">
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatter.format(totals.subtotal)}</strong>
            </div>

            {discount > 0 && (
              <div className="summary-row">
                <span>Discount</span>
                <strong>-{formatter.format(discount)}</strong>
              </div>
            )}

            <div className="summary-row total">
              <span>Grand Total</span>
              <strong>{formatter.format(totals.subtotal - discount)}</strong>
            </div>

            <div className="summary-row small">
              Cash on Delivery only (no online payment).
            </div>
          </div>

          {/* Coupon Section */}
          <form className="coupon-form" onSubmit={applyCoupon}>
            <label>
              Coupon Code
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Enter code (e.g., NATURE20)"
              />
            </label>
            <button type="submit" className="apply-coupon-btn">
              Apply
            </button>
            {couponMessage && <p className="coupon-msg">{couponMessage}</p>}
          </form>

          {/* Checkout Form */}
          <form className="checkout-form" onSubmit={onSubmit}>
            <h3>Delivery Details</h3>
            <label>
              Full name
              <input name="name" value={form.name} onChange={onChange} required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={onChange} required />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" value={form.phone} onChange={onChange} required />
            </label>

            <label>
              Address line 1
              <input name="address1" value={form.address1} onChange={onChange} required />
            </label>
            <label>
              Address line 2
              <input name="address2" value={form.address2} onChange={onChange} />
            </label>

            <div className="grid-3">
              <label>
                City
                <input name="city" value={form.city} onChange={onChange} required />
              </label>
              <label>
                State/Province
                <input name="state" value={form.state} onChange={onChange} required />
              </label>
              <label>
                Postal Code
                <input name="postalCode" value={form.postalCode} onChange={onChange} required />
              </label>
            </div>

            <label>
              Country
              <input name="country" value={form.country} onChange={onChange} required />
            </label>

            <h3>Payment</h3>
            <div className="pay-options">
              <label>
                <input type="radio" name="payment" value="cod" checked readOnly /> Cash on Delivery
              </label>
            </div>

            <button className="place-order-btn" type="submit">
              Place Order
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
