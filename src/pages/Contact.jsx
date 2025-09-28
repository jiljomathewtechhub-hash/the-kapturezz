// src/pages/Contact.jsx
import { useEffect, useMemo, useState } from "react";
import app from "../services/firebaseConfig";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  limit,
  getDocs,
} from "firebase/firestore";

const db = getFirestore(app);
const CONTACTS_COL = "contacts";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submissions, setSubmissions] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [showSubmissions, setShowSubmissions] = useState(false);

  // simple validations
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const maxChars = 500;

  const emailValid = useMemo(() => {
    if (!form.email) return false;
    // simple email pattern
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  }, [form.email]);

  const remaining = maxChars - form.message.length;
  const overLimit = remaining < 0;

  function handle(e) {
    const { name, value } = e.target;
    setForm((s) => ({
      ...s,
      [name]: name === "message" ? value.slice(0, maxChars + 1) : value,
    }));
  }

  function onBlur(e) {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  }

  async function submit(e) {
    e.preventDefault();
    setError(null);

    // Basic validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill all fields.");
      return;
    }
    if (!emailValid) {
      setError("Please enter a valid email address.");
      return;
    }
    if (overLimit) {
      setError(`Message is too long. Please keep it under ${maxChars} characters.`);
      return;
    }

    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, CONTACTS_COL), {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        createdAt: serverTimestamp(),
      });

      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTouched({ name: false, email: false, message: false });
      console.log("Contact saved, id:", docRef.id);
    } catch (err) {
      console.error("Error saving contact:", err);
      setError("Failed to send message. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  async function fetchRecentSubmissions() {
    setFetching(true);
    setError(null);
    try {
      const q = query(
        collection(db, CONTACTS_COL),
        orderBy("createdAt", "desc"),
        limit(20)
      );
      const snap = await getDocs(q);
      const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setSubmissions(docs);
      setShowSubmissions(true);
    } catch (err) {
      console.error("Error fetching submissions:", err);
      setError("Failed to load submissions.");
    } finally {
      setFetching(false);
    }
  }

  // Decorative blob BG (optional): scroll to top on mount for nice reveal
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="relative">
      {/* background orbs */}
      <div className="form-orb form-orb--tl" />
      <div className="form-orb form-orb--br" />

      <div className="form-card">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-emerald-900">
              Get in touch
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              We usually reply within a day. Tell us a bit about your query.
            </p>
          </div>

          <span
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm border bg-white/70 backdrop-blur"
            title="Secure & private"
          >
            <svg
              aria-hidden
              width="16"
              height="16"
              viewBox="0 0 24 24"
              className="opacity-80"
              fill="currentColor"
            >
              <path d="M12 1a7 7 0 0 0-7 7v3H4a2 2 0 0 0-2 2v7a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-7a2 2 0 0 0-2-2h-1V8a7 7 0 0 0-7-7Zm0 2a5 5 0 0 1 5 5v3H7V8a5 5 0 0 1 5-5Z" />
            </svg>
            Secure
          </span>
        </div>

        {error && (
          <div className="form-alert form-alert--error" role="alert">
            <div className="form-alert__icon">!</div>
            <div>{error}</div>
          </div>
        )}

        {sent ? (
          <div className="form-success">
            <div className="form-success__icon" aria-hidden>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
              </svg>
            </div>
            <div>
              <h3 className="text-emerald-900 font-semibold">Message sent!</h3>
              <p className="text-sm text-emerald-800/80">
                Thanks — your message was received. We’ll get back to you soon.
              </p>
              <button
                type="button"
                className="btn-secondary mt-3"
                onClick={() => setSent(false)}
              >
                Send another message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="form-grid" noValidate>
            {/* Name */}
            <div className="input-wrap">
              <label htmlFor="name" className="input-label">
                Full Name
              </label>
              <div className="input-with-icon">
                <span className="input-icon" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-5 0-9 2.5-9 5.5V22h18v-2.5c0-3-4-5.5-9-5.5Z" />
                  </svg>
                </span>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handle}
                  onBlur={onBlur}
                  placeholder="Jane Doe"
                  className={`input ${touched.name && !form.name.trim() ? "input--invalid" : ""}`}
                  autoComplete="name"
                  required
                />
              </div>
              {touched.name && !form.name.trim() && (
                <p className="input-hint input-hint--error">Your name is required.</p>
              )}
            </div>

            {/* Email */}
            <div className="input-wrap">
              <label htmlFor="email" className="input-label">
                Email Address
              </label>
              <div className="input-with-icon">
                <span className="input-icon" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4a2 2 0 0 0-2 2v1l10 6 10-6V6a2 2 0 0 0-2-2Zm0 6.5-8 4.8-8-4.8V18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2Z" />
                  </svg>
                </span>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handle}
                  onBlur={onBlur}
                  placeholder="you@example.com"
                  className={`input ${touched.email && !emailValid ? "input--invalid" : ""}`}
                  autoComplete="email"
                  required
                />
              </div>
              {touched.email && !emailValid && (
                <p className="input-hint input-hint--error">Enter a valid email.</p>
              )}
            </div>

            {/* Message */}
            <div className="input-wrap">
              <label htmlFor="message" className="input-label">
                Message
              </label>
              <div className="input-with-icon input-with-icon--top">
                <span className="input-icon" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2 3h20v14H6l-4 4V3Z" />
                  </svg>
                </span>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handle}
                  onBlur={onBlur}
                  placeholder="How can we help?"
                  className={`input textarea ${touched.message && !form.message.trim() ? "input--invalid" : ""}`}
                  required
                />
              </div>
              <div className="flex items-center justify-between mt-2">
                {touched.message && !form.message.trim() ? (
                  <p className="input-hint input-hint--error">Please write a message.</p>
                ) : (
                  <p className="input-hint">We reply within 24 hours.</p>
                )}
                <span
                  className={`text-xs tabular-nums ${
                    overLimit ? "text-red-600" : "text-slate-500"
                  }`}
                >
                  {Math.max(0, remaining)} / {maxChars}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="btn-primary"
                disabled={loading}
                aria-busy={loading ? "true" : "false"}
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="spinner" aria-hidden />
                    Sending…
                  </span>
                ) : (
                  "Send message"
                )}
              </button>

              <button
                type="button"
                onClick={() => (submissions ? setShowSubmissions((s) => !s) : fetchRecentSubmissions())}
                className="btn-ghost"
                disabled={fetching}
                aria-expanded={showSubmissions ? "true" : "false"}
              >
                {fetching ? "Loading…" : showSubmissions ? "Hide submissions" : "View submissions"}
              </button>
            </div>
          </form>
        )}

        {/* Recent submissions (collapsible) */}
        {showSubmissions && submissions && submissions.length > 0 && (
          <div className="mt-6">
            <details open className="submissions">
              <summary className="submissions__summary">
                Recent submissions <span className="submissions__count">({submissions.length})</span>
              </summary>
              <ul className="submissions__list">
                {submissions.map((s) => (
                  <li key={s.id} className="submissions__item">
                    <div className="font-medium">
                      {s.name} —{" "}
                      <span className="text-slate-500 text-sm">{s.email}</span>
                    </div>
                    <div className="mt-1 text-slate-700">{s.message}</div>
                    <div className="mt-2 text-xs text-slate-400">
                      {s.createdAt?.toDate ? s.createdAt.toDate().toLocaleString() : "—"}
                    </div>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        )}
      </div>
    </div>
  );
}
