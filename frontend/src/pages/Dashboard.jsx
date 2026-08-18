import React, { useEffect, useState } from "react";
import api from "../lib/api";
import { useAuth } from "../lib/auth";
import ListingCard from "../components/ListingCard";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const Dashboard = () => {
  const { user, refresh } = useAuth();
  const [tab, setTab] = useState("mine");
  const [mine, setMine] = useState([]);
  const [saved, setSaved] = useState([]);

  const load = async () => {
    const [m, s] = await Promise.all([
      api.get("/listings/mine"),
      api.get("/listings/saved"),
    ]);
    setMine(m.data);
    setSaved(s.data);
  };

  useEffect(() => { load(); }, []);

  const toggleSave = async (id) => {
    await api.post(`/listings/${id}/save`);
    await refresh();
    await load();
    toast.success("Updated");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8" data-testid="dashboard-page">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-[#1a1a1a]">{user?.name}</h1>
          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>
        <div className="flex gap-2">
          <Link to="/profile" data-testid="dashboard-profile-link" className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">Edit profile</Link>
          <Link to="/create" data-testid="dashboard-new-listing" className="bg-[#4A7C6F] text-white rounded-lg px-3 py-1.5 text-sm font-medium hover:bg-[#3d6a5e] transition-colors">New listing</Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-500">My listings</p>
          <p className="text-2xl font-semibold text-[#1a1a1a] mt-1">{mine.length}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-500">Saved items</p>
          <p className="text-2xl font-semibold text-[#1a1a1a] mt-1">{saved.length}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-500">Total views</p>
          <p className="text-2xl font-semibold text-[#1a1a1a] mt-1">{mine.reduce((a, l) => a + (l.views || 0), 0)}</p>
        </div>
      </div>

      <div className="flex gap-4 mb-4 border-b border-gray-200">
        {["mine", "saved"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            data-testid={`tab-${t}`}
            className={`pb-2 text-sm -mb-px border-b-2 transition-colors ${tab === t ? "border-[#4A7C6F] text-[#1a1a1a] font-medium" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            {t === "mine" ? `My listings (${mine.length})` : `Saved (${saved.length})`}
          </button>
        ))}
      </div>

      {tab === "mine" ? (
        mine.length === 0 ? (
          <Empty msg="You haven't listed anything yet." cta="/create" ctaLabel="Post a listing" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {mine.map((l) => <ListingCard key={l.id} listing={l} />)}
          </div>
        )
      ) : saved.length === 0 ? (
        <Empty msg="No saved items yet." cta="/marketplace" ctaLabel="Browse marketplace" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {saved.map((l) => <ListingCard key={l.id} listing={l} onToggleSave={toggleSave} saved />)}
        </div>
      )}
    </div>
  );
};

const Empty = ({ msg, cta, ctaLabel }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
    <p className="text-sm text-gray-500 mb-3">{msg}</p>
    <Link to={cta} className="text-sm text-[#4A7C6F] font-medium hover:underline">{ctaLabel}</Link>
  </div>
);

export default Dashboard;
