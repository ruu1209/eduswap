import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../lib/api";
import { toast } from "sonner";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", password: "", branch: "", year: "", hostel: "", phone: "",
  });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email.toLowerCase().endsWith("@vitstudent.ac.in")) {
      return toast.error("Only @vitstudent.ac.in emails allowed");
    }
    setBusy(true);
    try {
      const res = await api.post("/auth/register", form);
      if (res.data.dev_otp) {
        toast.success(`DEV mode — your OTP: ${res.data.dev_otp}`, { duration: 10000 });
      } else {
        toast.success("Check your VIT email for the OTP");
      }
      navigate("/verify", { state: { email: form.email } });
    } catch (err) {
      toast.error(err.response?.data?.detail || "Registration failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-10" data-testid="register-page">
      <div className="w-full max-w-md">
        <h1 className="text-xl font-semibold text-[#1a1a1a] mb-1">Create an account</h1>
        <p className="text-sm text-gray-500 mb-6">You'll need your <span className="font-medium">@vitstudent.ac.in</span> email</p>
        <form onSubmit={submit} className="space-y-4">
          <Input label="Full name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} testid="register-name" />
          <Input label="VIT email" type="email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} testid="register-email" placeholder="name.2023@vitstudent.ac.in" />
          <Input label="Password" type="password" required value={form.password} onChange={(v) => setForm({ ...form, password: v })} testid="register-password" placeholder="At least 6 characters" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Branch" value={form.branch} onChange={(v) => setForm({ ...form, branch: v })} testid="register-branch" placeholder="CSE" />
            <Input label="Year" value={form.year} onChange={(v) => setForm({ ...form, year: v })} testid="register-year" placeholder="2nd Year" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Hostel (optional)" value={form.hostel} onChange={(v) => setForm({ ...form, hostel: v })} testid="register-hostel" />
            <Input label="Phone (optional)" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} testid="register-phone" />
          </div>
          <button type="submit" disabled={busy} data-testid="register-submit" className="w-full bg-[#4A7C6F] text-white rounded-lg py-2.5 text-sm font-medium hover:bg-[#3d6a5e] transition-colors disabled:opacity-50">
            {busy ? "Sending OTP…" : "Create account"}
          </button>
        </form>
        <p className="text-sm text-center mt-6 text-gray-500">
          Already have an account? <Link to="/login" className="text-[#4A7C6F] font-medium hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

const Input = ({ label, value, onChange, type = "text", required, testid, placeholder }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)} data-testid={testid} placeholder={placeholder} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4A7C6F] focus:ring-1 focus:ring-[#4A7C6F]/20" />
  </div>
);

export default Register;
