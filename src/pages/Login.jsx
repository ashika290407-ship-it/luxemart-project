import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // 'success' | 'error'

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        // credentials: 'include' // enable if backend uses cookies
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setMessage(data.message || "Invalid email or password");
        setMessageType("error");
        return;
      }

      if (!data.token) {
        setMessage("Login failed. Please try again.");
        setMessageType("error");
        return;
      }

      localStorage.setItem("token", data.token);
      setMessage("Login successful!");
      setMessageType("success");
    } catch (err) {
      setMessage("Invalid email or password");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#07140F" }}>
      {/* Left Brand Panel */}
      <div
        style={{
          flex: "0 0 44%",
          background: "radial-gradient(120% 120% at 20% 15%, #0B2B26 0%, #07140F 70%)",
          padding: "6vw",
          color: "#F4EFE6",
        }}
      >
        <p style={{ fontSize: "12px", letterSpacing: "0.22em", color: "#E3C77D" }}>Members Only</p>
        <h1 style={{ fontSize: "clamp(40px, 6vw, 68px)", fontStyle: "italic" }}>Luxe Mart</h1>
        <p style={{ color: "#7C9A82" }}>Curated goods, considered service.</p>
      </div>

      {/* Right Form Panel */}
      <div style={{ flex: 1, background: "#F4EFE6", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <form onSubmit={handleLogin} style={{ width: "380px" }}>
          <p style={{ color: "#C9A14A", fontSize: "11px", letterSpacing: "0.2em" }}>WELCOME BACK</p>
          <h2 style={{ fontSize: "32px", margin: "8px 0" }}>Sign in to your account</h2>

          <div style={{ marginBottom: "26px" }}>
            <label style={{ fontSize: "12px", color: "#5B6960" }}>Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{
                width: "100%",
                border: "none",
                borderBottom: "1.5px solid rgba(27,38,32,0.2)",
                background: "transparent",
                padding: "8px 2px",
                fontSize: "16px",
                outline: "none",
              }}
              required
            />
          </div>

          <div style={{ marginBottom: "30px" }}>
            <label style={{ fontSize: "12px", color: "#5B6960" }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••"
              style={{
                width: "100%",
                border: "none",
                borderBottom: "1.5px solid rgba(27,38,32,0.2)",
                background: "transparent",
                padding: "8px 2px",
                fontSize: "16px",
                outline: "none",
              }}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              border: "none",
              background: "linear-gradient(120deg, #1B2620 0%, #213830 100%)",
              color: "#F4EFE6",
              padding: "16px",
              fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          {/* Message below the button (Tailwind classes) */}
          {message && (
            <p
              className={`text-sm mt-2 ${messageType === "success" ? "text-green-600" : "text-red-600"}`}
              role={messageType === "success" ? "status" : "alert"}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
