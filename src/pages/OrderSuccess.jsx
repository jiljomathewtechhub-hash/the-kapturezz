import React, { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { SIZE_OPTIONS, FRAME_OPTIONS } from "../context/CartContext";

export default function OrderSuccess() {
  const { state } = useLocation();
  const orderId = state?.orderId;
  const order = state?.orderSummary;

  const fmt = useMemo(
    () => new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }),
    []
  );

  return (
    <section className="container order-success">
      <div className="success-card">
        <div className="success-icon" aria-hidden="true">✓</div>
        <h2>Order Successfully Placed</h2>
        <p>Your order has been received{order?.customer?.name ? `, ${order.customer.name}` : ""}.</p>
        {orderId && <p className="muted">Order ID: <code>{orderId}</code></p>}

        {/* Receipt */}
        {order && (
          <div className="receipt">
            <h3>Order Receipt</h3>
            <div className="receipt-grid">
              <div>
                <h4>Customer</h4>
                <p>
                  {order.customer?.name}<br/>
                  {order.customer?.email}<br/>
                  {order.customer?.phone}
                </p>
              </div>
              <div>
                <h4>Delivery Address</h4>
                <p>
                  {order.shippingAddress?.address1}<br/>
                  {order.shippingAddress?.address2 && <>{order.shippingAddress.address2}<br/></>}
                  {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}<br/>
                  {order.shippingAddress?.country}
                </p>
              </div>
              <div>
                <h4>Payment</h4>
                <p>{order.payment?.method} — {order.payment?.status}</p>
              </div>
            </div>

            <table className="receipt-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Options</th>
                  <th>Qty</th>
                  <th>Unit</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items?.map((i) => {
                  const size = SIZE_OPTIONS.find((s) => s.id === i.options?.size)?.label || i.options?.size;
                  const frame = FRAME_OPTIONS.find((f) => f.id === i.options?.frame)?.label || i.options?.frame;
                  return (
                    <tr key={i.id}>
                      <td>{i.title}</td>
                      <td>{size} / {frame}</td>
                      <td>{i.qty}</td>
                      <td>{fmt.format(i.unitPriceFinal)}</td>
                      <td>{fmt.format(i.lineTotal)}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={4} className="right">Subtotal</td>
                  <td>{fmt.format(order.totals?.subtotal || 0)}</td>
                </tr>
                <tr>
                  <td colSpan={4} className="right">Grand Total</td>
                  <td><strong>{fmt.format(order.totals?.grandTotal || 0)}</strong></td>
                </tr>
              </tfoot>
            </table>

            <div className="actions">
              <button onClick={() => window.print()} className="btn-ghost">Print Receipt</button>
              <Link to="/photos" className="btn-ghost">Continue Shopping</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
