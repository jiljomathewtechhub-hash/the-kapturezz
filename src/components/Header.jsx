import { useEffect, useState, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { auth } from "../services/firebaseConfig";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useCart } from "../context/CartContext";
import "../styles/main.css";

export default function Header({ user: userProp }) {
  const [user, setUser] = useState(userProp || null);
  const [openUser, setOpenUser] = useState(false);
  const [openCart, setOpenCart] = useState(false);

  const userMenuRef = useRef(null);
  const cartRef = useRef(null);

  const navigate = useNavigate();
  const { items, removeItem, updateQty, totals, lineTotals } = useCart();

  useEffect(() => setUser(userProp || null), [userProp]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // click outside to close menus
  useEffect(() => {
    function onClick(e) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setOpenUser(false);
      if (cartRef.current && !cartRef.current.contains(e.target)) setOpenCart(false);
    }
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  async function handleSignOut() {
    try {
      await signOut(auth);
      setOpenUser(false);
      navigate("/");
    } catch (err) {
      console.error("Sign out error:", err);
    }
  }

  const itemCount = items.reduce((n, i) => n + i.qty, 0);
  const currency = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });

  return (
    <header className="site-header">
      {/* TOP: logo centered, sign-in/user on the right */}
      <div className="header-top container">
        <Link to="/" className="logo-block" aria-label="Home">
          <div className="logo-badge" aria-hidden="true">
            <svg
              width="280"
              height="140"
              viewBox="0 0 1080 300"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-labelledby="camTitle camDesc"
              className="header-logo-svg"
            >
              <title id="camTitle">The Kapturezz Camera Logo</title>
              <desc id="camDesc">Stylized camera outline with gradient lens and bold text.</desc>
              <defs>
                <linearGradient id="lensGlow" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ff7a59" />
                  <stop offset="100%" stopColor="#ffcf66" />
                </linearGradient>
                <linearGradient id="flashGlow" x1="0" x2="1">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#4f46e5" />
                </linearGradient>
                <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#000" floodOpacity="0.18" />
                </filter>
              </defs>
              <rect x="60" y="90" width="260" height="160" rx="24" fill="none" stroke="#0f1724" strokeWidth="12" filter="url(#softShadow)" />
              <circle cx="190" cy="170" r="55" fill="url(#lensGlow)" stroke="#0f1724" strokeWidth="10" />
              <circle cx="190" cy="170" r="24" fill="#fff" opacity="0.9" />
              <rect x="280" y="60" width="60" height="34" rx="8" fill="url(#flashGlow)" stroke="#0f1724" strokeWidth="6" />
              <g transform="translate(400,180)" fontFamily="Poppins, Segoe UI, Arial, sans-serif">
                <text x="0" y="-15" fontSize="96" fontWeight="800" fill="#0f1724" letterSpacing="1">The Kapturezz</text>
                <text x="0" y="50" fontSize="28" fill="#475569" opacity="0.9">Every Shot Tells a Story</text>
              </g>
            </svg>
          </div>
        </Link>

        {/* user / sign-in on the right of the top bar */}
        <div className="user-block" ref={userMenuRef}>
          {user ? (
            <div className="user-menu">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenUser((o) => !o);
                  setOpenCart(false);
                }}
                aria-expanded={openUser}
                className="user-btn"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt="avatar" className="avatar" />
                ) : (
                  <div className="avatar avatar-letter" aria-hidden="true">
                    {user.displayName ? user.displayName[0].toUpperCase() : user.email?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
                <span className="user-label">{user.displayName || user.email}</span>
              </button>

              {openUser && (
                <div className="dropdown" role="menu" aria-label="User menu">
                  <Link to="/profile" onClick={() => setOpenUser(false)}>Profile</Link>
                  <Link to="/services" onClick={() => setOpenUser(false)}>My Services</Link>
                  <div className="divider" />
                  <button onClick={handleSignOut} className="signout">Sign out</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/signin" className="signin-btn">Sign in</Link>
          )}
        </div>
      </div>

      {/* NAV: links on left, cart on far right (same line) */}
      <nav className="nav-tabs" role="navigation" aria-label="Main navigation">
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? "nav-active" : "nav-link")}>Home</NavLink>
          <NavLink to="/photos" className={({ isActive }) => (isActive ? "nav-active" : "nav-link")}>Photos</NavLink>
          <NavLink to="/videos" className={({ isActive }) => (isActive ? "nav-active" : "nav-link")}>Videos</NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-active" : "nav-link")}>Contact</NavLink>
        </div>

        {/* cart button lives in nav; drawer drops from here */}
        <div className="nav-cart-wrap" ref={cartRef}>
          <button
            className="cart-btn"
            aria-label="Open cart"
            onClick={(e) => {
              e.stopPropagation();
              setOpenCart((v) => !v);
              setOpenUser(false);
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 4h-2l-1 2v2h2l3.6 7.59-1.35 2.45A1 1 0 0 0 9 20h10v-2H9.42l.93-1.68H17a1 1 0 0 0 .92-.62L21 7H7.42l-.7-1.4L6.18 5H7zM7 22a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm10 0a2 2 0 1 0 .001-3.999A2 2 0 0 0 17 22z"/>
            </svg>
            {itemCount > 0 && <span className="cart-badge" aria-label={`${itemCount} items in cart`}>{itemCount}</span>}
          </button>

          {openCart && (
            <div className="cart-drawer cart-drawer--nav" role="dialog" aria-label="Mini cart">
              <div className="cart-drawer-header">
                <h3>My Cart</h3>
                <button className="cart-close" onClick={() => setOpenCart(false)} aria-label="Close cart">✕</button>
              </div>

              <div className="cart-drawer-body">
                {items.length === 0 ? (
                  <div className="cart-empty">Your cart is empty.</div>
                ) : (
                  <ul className="cart-list">
                    {items.map((i) => {
                      const { unit } = lineTotals(i);
                      return (
                        <li key={i.id} className="cart-item">
                          <img src={i.thumb} alt={i.title} />
                          <div className="cart-meta">
                            <div className="cart-title">{i.title}</div>
                            <div className="cart-price">{currency.format(unit)} × {i.qty}</div>
                            <div className="cart-qty">
                              <label className="visually-hidden" htmlFor={`qty-${i.id}`}>Quantity</label>
                              <input
                                id={`qty-${i.id}`}
                                type="number"
                                min="1"
                                value={i.qty}
                                onChange={(e) => updateQty(i.id, e.target.value)}
                              />
                              <button className="cart-remove" onClick={() => removeItem(i.id)}>Remove</button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="cart-drawer-footer">
                <div className="cart-subtotal">
                  <span>Subtotal</span>
                  <strong>{currency.format(totals.subtotal)}</strong>
                </div>
                <button
                  className="checkout-btn"
                  disabled={items.length === 0}
                  onClick={() => {
                    setOpenCart(false);
                    navigate("/checkout");
                  }}
                >
                  Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
