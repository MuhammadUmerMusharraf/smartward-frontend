"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { STORAGE_KEYS, writeStorage } from "../../lib/storage";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "",
  });

  const handleLogin = () => {
    if (!form.email.trim() || !form.password.trim() || !form.role.trim()) {
      toast.error("Please fill all login fields.");
      return;
    }

    const savedUserRaw = localStorage.getItem("smartwardUser");

    if (!savedUserRaw) {
      toast.error("No account found. Please create an account first.");
      router.push("/register");
      return;
    }

    let savedUser = null;

    try {
      savedUser = JSON.parse(savedUserRaw);
    } catch {
      toast.error("Saved account data is corrupted. Please register again.");
      router.push("/register");
      return;
    }

    const emailMatched =
      savedUser.email?.toLowerCase() === form.email.trim().toLowerCase();

    const passwordMatched = savedUser.password === form.password;
    const roleMatched = savedUser.role === form.role;

    if (!emailMatched || !passwordMatched || !roleMatched) {
      toast.error("Invalid credentials. Please use your registered email, password, and role.");
      return;
    }

    writeStorage(STORAGE_KEYS.USER, {
      fullName: savedUser.fullName,
      email: savedUser.email,
      role: savedUser.role,
      isLoggedIn: true,
    });

    toast.success("Login successful.");
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[30px] bg-white shadow-2xl lg:grid-cols-2">
        <div className="bg-[#0b4aa2] p-14 text-white">
          <div className="mb-10 text-5xl font-bold">SmartWard</div>

          <h1 className="max-w-md text-6xl font-bold leading-tight">
            Elevating Patient Care Through Precision.
          </h1>

          <p className="mt-10 max-w-lg text-2xl leading-10 text-blue-100">
            Access your clinical dashboard and patient records in a secure,
            streamlined environment designed for modern healthcare
            professionals.
          </p>
        </div>

        <div className="p-12">
          <h2 className="text-6xl font-bold text-slate-900">Welcome Back</h2>

          <p className="mt-4 text-2xl text-slate-600">
            Sign in to your medical workstation to continue.
          </p>

          <div className="mt-12 space-y-7">
            <div>
              <label className="mb-3 block text-lg font-bold uppercase tracking-wide text-slate-700">
                Email or Username
              </label>

              <input
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="name@clinical.com"
                className="h-20 w-full rounded-3xl border border-slate-200 bg-slate-100 px-6 text-2xl outline-none"
              />
            </div>

            <div>
              <label className="mb-3 block text-lg font-bold uppercase tracking-wide text-slate-700">
                Password
              </label>

              <input
                type="password"
                value={form.password}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, password: e.target.value }))
                }
                placeholder="Enter password"
                className="h-20 w-full rounded-3xl border border-slate-200 bg-slate-100 px-6 text-2xl outline-none"
              />
            </div>

            <div>
              <label className="mb-3 block text-lg font-bold uppercase tracking-wide text-slate-700">
                Clinical Role
              </label>

              <select
                value={form.role}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, role: e.target.value }))
                }
                className="h-20 w-full rounded-3xl border border-slate-200 bg-slate-100 px-6 text-2xl outline-none"
              >
                <option value="">Select role</option>
                <option value="Doctor">Doctor</option>
                <option value="Nurse">Nurse</option>
                <option value="Patient">Patient</option>
                <option value="Lab Technician">Lab Technician</option>
              </select>
            </div>

            <button
              onClick={handleLogin}
              className="h-20 w-full rounded-3xl bg-[#0b4aa2] text-3xl font-bold text-white transition hover:bg-[#08397d]"
            >
              Login
            </button>

            <p className="text-center text-lg text-slate-600">
              New to WardMaster?{" "}
              <button
                onClick={() => router.push("/register")}
                className="font-bold text-[#0b4aa2]"
              >
                Create Account
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}