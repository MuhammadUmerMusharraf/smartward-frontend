"use client";

import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validateEmail = (value) => {
    return /\S+@\S+\.\S+/.test(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Email address is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Enter a valid email address");
      return;
    }

    setSuccess("Reset link sent successfully to your email.");
    setEmail("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(90deg, #eef3f8 0%, #eef3f8 78%, #edf6f4 100%)",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          height: "78px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 34px",
          borderBottom: "1px solid rgba(15,23,42,0.05)",
        }}
      >
        <div
          style={{
            fontSize: "24px",
            fontWeight: "700",
            color: "#0b4aa2",
          }}
        >
          WardMaster
        </div>
        <div style={{ fontSize: "28px", color: "#64748b" }}>❔</div>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "30px 20px",
        }}
      >
        <div style={{ width: "100%", maxWidth: "500px" }}>
          <div
            style={{
              background: "#ffffff",
              borderRadius: "22px",
              boxShadow: "0 20px 60px rgba(15, 23, 42, 0.08)",
              padding: "42px 36px",
              marginBottom: "26px",
            }}
          >
            <div
              style={{
                width: "74px",
                height: "74px",
                borderRadius: "50%",
                background: "#f2f4f7",
                margin: "0 auto 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "34px",
              }}
            >
              🔁
            </div>

            <h1
              style={{
                textAlign: "center",
                fontSize: "32px",
                margin: "0 0 12px 0",
                color: "#111827",
                fontWeight: "700",
              }}
            >
              Forgot Password
            </h1>

            <p
              style={{
                textAlign: "center",
                fontSize: "16px",
                color: "#4b5563",
                margin: "0 0 34px 0",
              }}
            >
              Enter your email to receive a reset link
            </p>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: "700",
                    color: "#4b5563",
                    marginBottom: "10px",
                    letterSpacing: "1px",
                  }}
                >
                  EMAIL ADDRESS
                </label>

                <div style={{ position: "relative" }}>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                      setSuccess("");
                    }}
                    placeholder="clerk@medical-system.com"
                    style={{
                      width: "100%",
                      height: "58px",
                      borderRadius: "14px",
                      border: "1px solid #edf1f5",
                      background: "#f1f4f8",
                      padding: "0 50px 0 18px",
                      fontSize: "16px",
                      color: "#111827",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      right: "18px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#9ca3af",
                    }}
                  >
                    ✉️
                  </span>
                </div>

                {error && (
                  <p style={{ color: "red", fontSize: "13px", marginTop: "8px" }}>
                    {error}
                  </p>
                )}

                {success && (
                  <p style={{ color: "green", fontSize: "13px", marginTop: "8px" }}>
                    {success}
                  </p>
                )}
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  height: "60px",
                  border: "none",
                  borderRadius: "999px",
                  background: "#0b4aa2",
                  color: "white",
                  fontSize: "18px",
                  fontWeight: "700",
                  cursor: "pointer",
                  boxShadow: "0 16px 28px rgba(11, 74, 162, 0.22)",
                  marginTop: "8px",
                }}
              >
                Send Reset Link →
              </button>
            </form>

            <Link
              href="/login"
              style={{
                display: "block",
                width: "100%",
                height: "58px",
                lineHeight: "58px",
                textAlign: "center",
                borderRadius: "999px",
                background: "#d8dde3",
                color: "#0b4aa2",
                fontSize: "16px",
                fontWeight: "700",
                textDecoration: "none",
                marginTop: "16px",
              }}
            >
              Back to Login
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "18px",
              marginBottom: "26px",
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.55)",
                borderRadius: "18px",
                padding: "22px",
                minHeight: "120px",
              }}
            >
              <div style={{ fontSize: "22px", marginBottom: "12px" }}>🛡️</div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: "700",
                  color: "#334155",
                  letterSpacing: "1px",
                  marginBottom: "8px",
                }}
              >
                SECURE ACCESS
              </div>
              <div style={{ fontSize: "14px", color: "#6b7280", lineHeight: "1.6" }}>
                Encrypted recovery protocols for institutional safety.
              </div>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.55)",
                borderRadius: "18px",
                padding: "22px",
                minHeight: "120px",
              }}
            >
              <div style={{ fontSize: "22px", marginBottom: "12px" }}>🎧</div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: "700",
                  color: "#334155",
                  letterSpacing: "1px",
                  marginBottom: "8px",
                }}
              >
                NEED HELP?
              </div>
              <div style={{ fontSize: "14px", color: "#6b7280", lineHeight: "1.6" }}>
                Contact your hospital administrator for manual reset.
              </div>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              color: "#b0bac9",
              fontSize: "14px",
            }}
          >
            <div style={{ marginBottom: "14px" }}>
              <span style={{ margin: "0 16px" }}>PRIVACY POLICY</span>
              <span style={{ margin: "0 16px" }}>TERMS OF SERVICE</span>
              <span style={{ margin: "0 16px" }}>SECURITY PROTOCOLS</span>
            </div>
            <div>© 2026 CLINICAL PRECISION SYSTEMS. SECURE MEDICAL ACCESS.</div>
          </div>
        </div>
      </div>
    </div>
  );
}