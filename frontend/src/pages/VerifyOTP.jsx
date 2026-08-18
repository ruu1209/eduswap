import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../lib/api";
import { useAuth } from "../lib/auth";
import { toast } from "sonner";

const VerifyOTP = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);

  const verify = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await api.post("/auth/verify-otp", { email, otp });
      login(res.data.token, res.data.user);
      toast.success("You're in! Welcome to EduSwap.");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Invalid OTP");
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    try {
      const res = await api.post("/auth/resend-otp", { email });
      if (res.data.dev_otp) toast.success(`DEV mode — your OTP: ${res.data.dev_otp}`, { duration: 10000 });
      else toast.success("OTP re-sent to your email");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-10" data-testid="verify-page">
      <div className="w-full max-w-sm">
        <h1 className="text-xl font-semibold text-[#1a1a1a] mb-1">Check your email</h1>
        <p className="text-sm text-gray-500 mb-6">Enter the 6-digit code we sent to your VIT email.</p>
        <form onSubmit={verify} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} data-testid="verify-email" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4A7C6F] focus:ring-1 focus:ring-[#4A7C6F]/20" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Verification code</label>
            <input
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              data-testid="verify-otp"
              maxLength={6}
              className="w-full border border-gray-200 rounded-lg px-3 py-3 text-center text-lg tracking-[0.3em] font-medium focus:outline-none focus:border-[#4A7C6F] focus:ring-1 focus:ring-[#4A7C6F]/20"
              placeholder="000000"
            />
          </div>
          <button type="submit" disabled={busy} data-testid="verify-submit" className="w-full bg-[#4A7C6F] text-white rounded-lg py-2.5 text-sm font-medium hover:bg-[#3d6a5e] transition-colors disabled:opacity-50">
            {busy ? "Verifying…" : "Verify"}
          </button>
        </form>
        <button onClick={resend} data-testid="resend-otp" className="mt-4 w-full text-sm text-gray-500 hover:text-[#4A7C6F] transition-colors">
          Didn't get it? Resend code
        </button>
      </div>
    </div>
  );
};

export default VerifyOTP;
