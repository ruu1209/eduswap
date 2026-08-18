import React, { useState } from "react";
import api from "../lib/api";
import { useAuth } from "../lib/auth";
import { toast } from "sonner";

const fileToBase64 = (file) =>
  new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });

const Profile = () => {
  const { user, refresh } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "", branch: user?.branch || "", year: user?.year || "",
    hostel: user?.hostel || "", phone: user?.phone || "", profile_photo: user?.profile_photo || "",
  });
  const [busy, setBusy] = useState(false);

  const onPhoto = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const b64 = await fileToBase64(f);
    setForm({ ...form, profile_photo: b64 });
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.put("/users/me", form);
      await refresh();
      toast.success("Profile updated");
    } catch (e) {
      toast.error("Failed to update");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-8" data-testid="profile-page">
      <h1 className="text-xl font-semibold text-[#1a1a1a] mb-6">Edit profile</h1>
      <form onSubmit={submit} className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center text-lg font-medium text-gray-500">
            {form.profile_photo ? <img src={form.profile_photo} alt="" className="w-full h-full object-cover" /> : (user?.name || "?")[0].toUpperCase()}
          </div>
          <label className="text-sm text-[#4A7C6F] font-medium cursor-pointer hover:underline">
            Change photo
            <input type="file" accept="image/*" className="hidden" onChange={onPhoto} data-testid="profile-photo-input" />
          </label>
        </div>
        <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} testid="profile-name" />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input value={user?.email || ""} disabled className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 text-gray-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Branch" value={form.branch} onChange={(v) => setForm({ ...form, branch: v })} testid="profile-branch" placeholder="e.g. CSE" />
          <Field label="Year" value={form.year} onChange={(v) => setForm({ ...form, year: v })} testid="profile-year" placeholder="e.g. 2nd Year" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Hostel (optional)" value={form.hostel} onChange={(v) => setForm({ ...form, hostel: v })} testid="profile-hostel" />
          <Field label="Phone (shared with buyers)" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} testid="profile-phone" />
        </div>
        <button type="submit" disabled={busy} data-testid="save-profile-btn" className="bg-[#4A7C6F] text-white rounded-lg px-5 py-2.5 text-sm font-medium hover:bg-[#3d6a5e] transition-colors disabled:opacity-50">
          {busy ? "Saving…" : "Save changes"}
        </button>
      </form>
    </div>
  );
};

const Field = ({ label, value, onChange, testid, placeholder }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input value={value} onChange={(e) => onChange(e.target.value)} data-testid={testid} placeholder={placeholder} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4A7C6F]" />
  </div>
);

export default Profile;
