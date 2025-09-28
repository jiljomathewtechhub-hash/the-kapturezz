// src/pages/Profile.jsx
import { useEffect, useState } from "react";
import { auth } from "../services/firebaseConfig";
import { onAuthStateChanged, updateProfile } from "firebase/auth";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [displayName, setDisplayName] = useState("");
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setDisplayName(u?.displayName || "");
    });
    return () => unsub();
  }, []);

  async function saveProfile(e) {
    e.preventDefault();
    setMsg(null);
    if (!user) return setMsg("No user signed in.");
    try {
      await updateProfile(user, { displayName });
      setMsg("Profile updated.");
    } catch (err) {
      setMsg("Update failed.");
      console.error(err);
    }
  }

  if (!user) {
    return <div className="card">Please sign in to view your profile.</div>;
  }

  return (
    <div className="card">
      <h2 style={{ fontWeight: 700 }}>Profile</h2>
      <div style={{ display: "flex", gap: 12, marginTop: 12, alignItems: "center" }}>
        {user.photoURL ? (
          <img src={user.photoURL} alt="avatar" style={{ width: 80, height: 80, borderRadius: 8 }} />
        ) : (
          <div style={{ width: 80, height: 80, borderRadius: 8, background: "#eef2f7", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {user.displayName ? user.displayName[0].toUpperCase() : user.email?.[0]?.toUpperCase()}
          </div>
        )}
        <div>
          <div style={{ fontWeight: 700 }}>{user.displayName || user.email}</div>
          <div style={{ color: "#64748b" }}>{user.email}</div>
        </div>
      </div>

      <form onSubmit={saveProfile} style={{ marginTop: 16 }}>
        <label style={{ display: "block", marginBottom: 8 }}>Display name</label>
        <input value={displayName} onChange={(e)=>setDisplayName(e.target.value)} className="w-full p-2 border rounded" />
        <div style={{ marginTop: 10 }}>
          <button className="btn btn-primary">Save</button>
        </div>
      </form>

      {msg && <div style={{ marginTop: 12 }}>{msg}</div>}
    </div>
  );
}
