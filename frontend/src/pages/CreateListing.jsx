import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../lib/api";
import { toast } from "sonner";
import { Upload, X } from "lucide-react";

const fileToBase64 = (file) =>
  new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });

const CreateListing = () => {
  const { id } = useParams();
  const editing = !!id;
  const navigate = useNavigate();
  const [meta, setMeta] = useState({ categories: [], conditions: [] });
  const [form, setForm] = useState({
    title: "", description: "", price: "", category: "", condition: "", campus_location: "", images: [],
  });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get("/categories").then((r) => setMeta(r.data));
    if (editing) {
      api.get(`/listings/${id}`).then((r) => setForm({
        title: r.data.title || "", description: r.data.description || "",
        price: r.data.price ?? "", category: r.data.category || "",
        condition: r.data.condition || "", campus_location: r.data.campus_location || "",
        images: r.data.images || [],
      }));
    }
  }, [id, editing]);

  const onFiles = async (e) => {
    const files = Array.from(e.target.files).slice(0, 5 - form.images.length);
    const b64 = await Promise.all(files.map(fileToBase64));
    setForm({ ...form, images: [...form.images, ...b64].slice(0, 5) });
  };

  const removeImage = (i) =>
    setForm({ ...form, images: form.images.filter((_, idx) => idx !== i) });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.category || !form.condition || !form.campus_location) {
      return toast.error("Please fill all required fields");
    }
    setBusy(true);
    try {
      const payload = { ...form, price: parseFloat(form.price) || 0 };
      const res = editing
        ? await api.put(`/listings/${id}`, payload)
        : await api.post("/listings", payload);
      toast.success(editing ? "Updated!" : "Listing posted!");
      navigate(`/listing/${editing ? id : res.data.id}`);
    } catch (e) {
      toast.error(e.response?.data?.detail || "Failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8" data-testid="create-listing-page">
      <h1 className="text-xl font-semibold text-[#1a1a1a] mb-6">
        {editing ? "Edit listing" : "New listing"}
      </h1>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} data-testid="create-title" required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4A7C6F]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
            <input type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} data-testid="create-price" required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4A7C6F]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} data-testid="create-category" required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#4A7C6F]">
              <option value="">Select…</option>
              {meta.categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
            <select value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} data-testid="create-condition" required className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#4A7C6F]">
              <option value="">Select…</option>
              {meta.conditions.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Where on campus?</label>
          <input value={form.campus_location} onChange={(e) => setForm({ ...form, campus_location: e.target.value })} data-testid="create-location" required placeholder="e.g. Men's Hostel Block A" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4A7C6F]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} data-testid="create-description" required rows={4} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#4A7C6F]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Photos (up to 5)</label>
          <div className="flex flex-wrap gap-2">
            {form.images.map((src, i) => (
              <div key={i} className="relative w-20 h-20 rounded-md overflow-hidden border border-gray-200">
                <img src={src} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => removeImage(i)} className="absolute top-0.5 right-0.5 bg-black/60 text-white rounded-full p-0.5"><X className="w-3 h-3" /></button>
              </div>
            ))}
            {form.images.length < 5 && (
              <label className="w-20 h-20 border border-dashed border-gray-300 rounded-md flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors" data-testid="upload-image-btn">
                <Upload className="w-4 h-4 text-gray-400" />
                <span className="text-[10px] text-gray-400 mt-0.5">Add</span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={onFiles} />
              </label>
            )}
          </div>
        </div>
        <button type="submit" disabled={busy} data-testid="submit-listing-btn" className="bg-[#4A7C6F] text-white rounded-lg px-5 py-2.5 text-sm font-medium hover:bg-[#3d6a5e] transition-colors disabled:opacity-50">
          {busy ? "Saving…" : editing ? "Update listing" : "Publish listing"}
        </button>
      </form>
    </div>
  );
};

export default CreateListing;
