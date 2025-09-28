// src/pages/Services.jsx
import { useEffect, useState } from "react";
import { auth } from "../services/firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { Link } from "react-router-dom";

export default function Services() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  if (!user) {
    return (
      <div className="card">
        <h2 style={{ fontWeight: 700 }}>My Services</h2>
        <p>Please <Link to="/signin">sign in</Link> to access your services and purchases.</p>
      </div>
    );
  }

  // Replace this with actual user-specific data from Firestore when you add it.
  return (
    <div className="card">
      <h2 style={{ fontWeight: 700 }}>My Services</h2>
      <p>Welcome back, {user.displayName || user.email} — here are services available to you:</p>
      <ul style={{ marginTop: 12 }}>
        <li>• Purchase history (coming soon)</li>
        <li>• Saved favorites</li>
        <li>• Exclusive downloads</li>
      </ul>
    </div>
  );
}
