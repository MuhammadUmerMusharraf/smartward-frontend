"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";

function getPasswordStrength(password) {
  const pass = String(password || "").trim();

  if (!pass) {
    return {
      label: "",
      color: "#d6dbe3",
      width: "0%",
      bars: [false, false, false],
      canCreate: false,
      message: "",
    };
  }

  const easyPasswords = [
    "123",
    "1234",
    "12345",
    "123456",
    "1234567",
    "12345678",
    "1111",
    "111111",
    "0000",
    "000000",
    "password",
    "qwerty",
    "admin",
    "admin123",
  ];

  const lower = pass.toLowerCase();
  const repeatedChar = /^([a-zA-Z0-9])\1+$/.test(pass);
  const sequential =
    /^[0-9]+$/.test(pass) &&
    ("1234567890".includes(pass) || "0987654321".includes(pass));

  if (
    pass.length < 4 ||
    easyPasswords.includes(lower) ||
    repeatedChar ||
    sequential
  ) {
    return {
      label: "EASY",
      color: "#dc2626",
      width: "33%",
      bars: [true, false, false],
      canCreate: false,
      message: "Easy password is not allowed. Use moderate or strong password.",
    };
  }

  let score = 0;

  if (pass.length >= 4) score += 1;
  if (pass.length >= 8) score += 1;
  if (/[a-z]/.test(pass)) score += 1;
  if (/[A-Z]/.test(pass)) score += 1;
  if (/[0-9]/.test(pass)) score += 1;
  if (/[^A-Za-z0-9]/.test(pass)) score += 1;

  if (score >= 4) {
    return {
      label: "STRONG",
      color: "#0b7a58",
      width: "100%",
      bars: [true, true, true],
      canCreate: true,
      message: "Strong password. Account can be created.",
    };
  }

  return {
    label: "MODERATE",
    color: "#0b7a58",
    width: "66%",
    bars: [true, true, false],
    canCreate: true,
    message: "Moderate password. Account can be created.",
  };
}

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    role: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const strength = useMemo(
    () => getPasswordStrength(form.password),
    [form.password]
  );

  const inputStyle = {
    width: "100%",
    height: "58px",
    borderRadius: "14px",
    border: "1px solid #edf1f5",
    background: "#f1f4f8",
    padding: "0 18px",
    fontSize: "16px",
    color: "#111827",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    fontWeight: "700",
    color: "#4b5563",
    marginBottom: "10px",
    letterSpacing: "1px",
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "", general: "" });
  };

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Medical email is required";
    } else if (!validateEmail(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.role.trim()) {
      newErrors.role = "Professional role is required";
    }

    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    } else if (!strength.canCreate) {
      newErrors.password =
        "Easy password is not allowed. Please use moderate or strong password.";
    }

    if (!form.confirmPassword.trim()) {
      newErrors.confirmPassword = "Confirm password is required";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    const savedUser = {
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      role: form.role,
      password: form.password,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("smartwardUser", JSON.stringify(savedUser));

    toast.success("Account created successfully. Please login.");

    setTimeout(() => {
      router.push("/login");
    }, 700);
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

        <button
          onClick={() => toast.success("Help opened")}
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            border: "none",
            background: "#64748b",
            color: "#fff",
            fontWeight: "700",
            cursor: "pointer",
          }}
        >
          ?
        </button>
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
        <div
          style={{
            width: "100%",
            maxWidth: "570px",
            background: "#ffffff",
            borderRadius: "22px",
            boxShadow: "0 20px 60px rgba(15, 23, 42, 0.08)",
            padding: "44px 48px",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              color: "#0b4aa2",
              fontSize: "32px",
              margin: "0 0 10px 0",
              fontWeight: "700",
            }}
          >
            Create Account
          </h1>

          <p
            style={{
              textAlign: "center",
              color: "#374151",
              fontSize: "16px",
              margin: "0 0 38px 0",
            }}
          >
            Register to access SmartWard system
          </p>

          {errors.general && (
            <p
              style={{
                color: "#dc2626",
                textAlign: "center",
                fontSize: "14px",
                marginBottom: "18px",
                fontWeight: "700",
              }}
            >
              {errors.general}
            </p>
          )}

          <form onSubmit={handleRegister}>
            <div style={{ marginBottom: "22px" }}>
              <label style={labelStyle}>FULL NAME</label>
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                style={inputStyle}
                placeholder="Dr. Julian Moore"
              />
              {errors.fullName && (
                <p style={{ color: "red", fontSize: "13px", marginTop: "6px" }}>
                  {errors.fullName}
                </p>
              )}
            </div>

            <div style={{ marginBottom: "22px" }}>
              <label style={labelStyle}>MEDICAL EMAIL</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                style={inputStyle}
                placeholder="j.moore@hospital.org"
              />
              {errors.email && (
                <p style={{ color: "red", fontSize: "13px", marginTop: "6px" }}>
                  {errors.email}
                </p>
              )}
            </div>

            <div style={{ marginBottom: "22px" }}>
              <label style={labelStyle}>PROFESSIONAL ROLE</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="">Select your clinical role</option>
                <option value="Doctor">Doctor</option>
                <option value="Nurse">Nurse</option>
                <option value="Patient">Patient</option>
                <option value="Lab Technician">Lab Technician</option>
              </select>
              {errors.role && (
                <p style={{ color: "red", fontSize: "13px", marginTop: "6px" }}>
                  {errors.role}
                </p>
              )}
            </div>

            <div style={{ marginBottom: "22px" }}>
              <label style={labelStyle}>PASSWORD</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                style={inputStyle}
                placeholder="••••••••"
              />
              {errors.password && (
                <p style={{ color: "red", fontSize: "13px", marginTop: "6px" }}>
                  {errors.password}
                </p>
              )}

              <div
                style={{
                  marginTop: "14px",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr auto",
                  gap: "6px",
                  alignItems: "center",
                }}
              >
                {strength.bars.map((active, index) => (
                  <div
                    key={index}
                    style={{
                      height: "4px",
                      background: active ? strength.color : "#d6dbe3",
                      borderRadius: "10px",
                    }}
                  />
                ))}

                <span
                  style={{
                    marginLeft: "8px",
                    fontSize: "13px",
                    color: strength.color,
                    fontWeight: "700",
                    minWidth: "78px",
                  }}
                >
                  {strength.label || "TYPE"}
                </span>
              </div>

              {strength.message && (
                <p
                  style={{
                    color: strength.color,
                    fontSize: "12px",
                    marginTop: "8px",
                    fontWeight: "700",
                  }}
                >
                  {strength.message}
                </p>
              )}
            </div>

            <div style={{ marginBottom: "26px" }}>
              <label style={labelStyle}>CONFIRM PASSWORD</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                style={inputStyle}
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <p style={{ color: "red", fontSize: "13px", marginTop: "6px" }}>
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                height: "64px",
                border: "none",
                borderRadius: "999px",
                background: "#0b4aa2",
                color: "white",
                fontSize: "20px",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: "0 16px 28px rgba(11, 74, 162, 0.22)",
              }}
            >
              Create Account
            </button>
          </form>

          <p
            style={{
              textAlign: "center",
              marginTop: "34px",
              fontSize: "16px",
              color: "#4b5563",
            }}
          >
            Already have an account?{" "}
            <Link
              href="/login"
              style={{
                color: "#0b4aa2",
                fontWeight: "700",
                textDecoration: "none",
              }}
            >
              Login
            </Link>
          </p>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          padding: "0 20px 28px",
          color: "#b0bac9",
          fontSize: "14px",
        }}
      >
        <div style={{ marginBottom: "14px" }}>
          <span style={{ margin: "0 16px" }}>PRIVACY POLICY</span>
          <span style={{ margin: "0 16px" }}>TERMS OF SERVICE</span>
          <span style={{ margin: "0 16px" }}>SECURITY PROTOCOLS</span>
        </div>
        <div>© 2024 CLINICAL PRECISION SYSTEMS. SECURE MEDICAL ACCESS.</div>
      </div>
    </div>
  );
}