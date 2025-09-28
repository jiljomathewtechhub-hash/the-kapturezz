// src/pages/SignIn.jsx
import { useEffect, useState } from "react";
import { auth } from "../services/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

export default function SignIn() {
  const [mode, setMode] = useState("signin"); // 'signin' or 'signup'
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Listen for auth state changes to show signed-in user
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  function handleChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    const email = form.email.trim();
    const password = form.password;

    try {
      if (mode === "signin") {
        await signInWithEmailAndPassword(auth, email, password);
        setInfo("Signed in successfully.");
      } else {
        // signup flow
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        // optionally set display name if provided
        if (form.name && cred.user) {
          try {
            await updateProfile(cred.user, { displayName: form.name });
          } catch (updErr) {
            console.warn("updateProfile error:", updErr);
          }
        }
        setInfo("Account created — signed in.");
      }
      // clear password field for safety
      setForm((s) => ({ ...s, password: "" }));
    } catch (err) {
      // Firebase errors usually have code and message
      const msg = err?.message || "Authentication error";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      setInfo("Signed in with Google.");
    } catch (err) {
      setError(err?.message || "Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    try {
      await signOut(auth);
      setInfo("Signed out.");
    } catch (err) {
      setError(err?.message || "Sign out failed.");
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      {user ? (
        <div>
          <h2 className="text-2xl font-bold mb-4">Signed in</h2>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {user.photoURL ? (
              <img src={user.photoURL} alt="avatar" style={{ width: 56, height: 56, borderRadius: 8 }} />
            ) : (
              <div style={{ width: 56, height: 56, borderRadius: 8, background: "#eef2f7", display: "flex", alignItems: "center", justifyContent: "center", color: "#475569" }}>
                {user.displayName ? user.displayName[0].toUpperCase() : user.email?.[0]?.toUpperCase() || "U"}
              </div>
            )}
            <div>
              <div style={{ fontWeight: 700 }}>{user.displayName || user.email}</div>
              <div style={{ color: "#64748b", fontSize: 14 }}>{user.email}</div>
            </div>
          </div>

          <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
            <button className="px-4 py-2 bg-emerald-600 text-white rounded" onClick={handleSignOut}>
              Sign out
            </button>
          </div>

          {info && <div style={{ marginTop: 10, color: "#065f46" }}>{info}</div>}
          {error && <div style={{ marginTop: 10, color: "#b91c1c" }}>{error}</div>}
        </div>
      ) : (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <h2 className="text-2xl font-bold">{mode === "signin" ? "Sign in" : "Create account"}</h2>
            <div>
              <button
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="small-btn"
                aria-pressed={mode === "signup"}
                title="Toggle sign in / sign up"
              >
                {mode === "signin" ? "Switch to Sign up" : "Switch to Sign in"}
              </button>
            </div>
          </div>

          {error && <div className="text-red-600 mb-2">{error}</div>}
          {info && <div style={{ color: "#065f46", marginBottom: 8 }}>{info}</div>}

          <form onSubmit={handleSubmit} className="space-y-3" autoComplete="on">
            {mode === "signup" && (
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full name (optional)"
                className="w-full p-2 border rounded"
              />
            )}

            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-2 border rounded"
            />

            <input
              required
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password (6+ characters)"
              className="w-full p-2 border rounded"
            />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded" disabled={loading}>
                {mode === "signin" ? "Sign in" : "Create account"}
              </button>

              <button type="button" onClick={handleGoogle} className="px-3 py-2 border rounded" disabled={loading}>
                Sign in with Google
              </button>
            </div>
          </form>

          <div style={{ marginTop: 10, color: "#64748b", fontSize: 13 }}>
            Tip: you can also sign in with Google. For email sign up, password must be at least 6 characters.
          </div>
        </div>
      )}
    </div>
  );
}
