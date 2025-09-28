import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

// Existing pages
import Home from "./pages/Home";
import Photos from "./pages/Photos";
import Videos from "./pages/Videos";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";

// New pages
import Profile from "./pages/Profile";
import Services from "./pages/Services";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./services/firebaseConfig";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900">
      <Header user={user} />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/photos" element={<Photos user={user} />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/services" element={<Services />} />
          {/* Cart flow */}
          <Route path="/checkout" element={<Checkout user={user} />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>
      </main>
      <Footer user={user} />
    </div>
  );
}
