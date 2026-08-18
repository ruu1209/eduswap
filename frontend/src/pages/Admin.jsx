import React, { useEffect, useState } from "react";
import api from "../lib/api";
import { toast } from "sonner";
import { Trash2, Ban, CheckCircle2 } from "lucide-react";

const Admin = () => {
  const [tab, setTab] = useState("stats");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);

  const load = async () => {
    const [s, u, r] = await Promise.all([
      api.get("/admin/stats"),
      api.get("/admin/users"),
      api.get("/admin/reports"),
    ]);
    setStats(s.data);
    setUsers(u.data);
    setReports(r.data);
  };

  useEffect(() => { load(); }, []);

  const toggleBan = async (u) => {
    await api.patch(`/admin/users/${u.id}`, { is_banned: !u.is_banned });
    toast.success(u.is_banned ? "Unbanned" : "Banned");
    load();
  };

  const resolveReport = async (id, action) => {
    await api.patch(`/admin/reports/${id}?action=${action}`);
    toast.success(action);
    load();
  };

  const deleteListing = async (listing_id) => {
    if (!window.confirm("Delete this listing?")) return;
    await api.delete(`/admin/listings/${listing_id}`);
    toast.success("Deleted");
    load();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8" data-testid="admin-page">
      <h1 className="text-xl font-semibold text-[#1a1a1a] mb-6">Admin</h1>

      <div className="flex gap-4 mb-6 border-b border-gray-200">
        {[["stats", "Overview"], ["users", `Users (${users.length})`], ["reports", `Reports (${reports.filter((r) => r.status === "pending").length})`]].map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            data-testid={`admin-tab-${k}`}
            className={`pb-2 text-sm -mb-px border-b-2 transition-colors ${tab === k ? "border-[#4A7C6F] text-[#1a1a1a] font-medium" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >{l}</button>
        ))}
      </div>

      {tab === "stats" && stats && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(stats).map(([k, v]) => (
            <div key={k} className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-gray-500">{k.replace(/_/g, " ")}</p>
              <p className="text-2xl font-semibold text-[#1a1a1a] mt-1">{v}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "users" && (
        <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left">
                <th className="p-3 font-medium text-gray-500">Name</th>
                <th className="p-3 font-medium text-gray-500">Email</th>
                <th className="p-3 font-medium text-gray-500">Role</th>
                <th className="p-3 font-medium text-gray-500">Verified</th>
                <th className="p-3 font-medium text-gray-500">Banned</th>
                <th className="p-3 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-gray-100">
                  <td className="p-3 font-medium text-[#1a1a1a]">{u.name}</td>
                  <td className="p-3 text-gray-500">{u.email}</td>
                  <td className="p-3 text-gray-500">{u.role}</td>
                  <td className="p-3 text-gray-500">{u.is_verified ? "✓" : "—"}</td>
                  <td className="p-3 text-gray-500">{u.is_banned ? "Yes" : "—"}</td>
                  <td className="p-3">
                    {u.role !== "admin" && (
                      <button onClick={() => toggleBan(u)} data-testid={`ban-${u.id}`} className="text-xs text-gray-600 border border-gray-200 rounded-md px-2 py-1 hover:bg-gray-50 inline-flex items-center gap-1">
                        <Ban className="w-3 h-3" /> {u.is_banned ? "Unban" : "Ban"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "reports" && (
        <div className="space-y-3">
          {reports.length === 0 && <p className="text-sm text-gray-500">No reports yet.</p>}
          {reports.map((r) => (
            <div key={r.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-sm font-medium text-[#1a1a1a]">{r.listing_title} <span className="text-xs text-gray-400 ml-1">{r.reason}</span></p>
                  <p className="text-xs text-gray-500 mt-1">Reported by: {r.reporter_email}</p>
                  {r.details && <p className="text-sm text-gray-600 mt-1">{r.details}</p>}
                  <p className="text-xs text-gray-400 mt-1">Status: <span className="font-medium">{r.status}</span></p>
                </div>
                <div className="flex gap-2">
                  {r.status === "pending" && (
                    <>
                      <button onClick={() => resolveReport(r.id, "resolved")} data-testid={`resolve-${r.id}`} className="text-xs text-[#4A7C6F] border border-[#4A7C6F]/30 rounded-md px-2 py-1 hover:bg-[#4A7C6F]/5 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Resolve
                      </button>
                      <button onClick={() => resolveReport(r.id, "dismissed")} className="text-xs text-gray-600 border border-gray-200 rounded-md px-2 py-1 hover:bg-gray-50">Dismiss</button>
                    </>
                  )}
                  <button onClick={() => deleteListing(r.listing_id)} data-testid={`delete-listing-${r.listing_id}`} className="text-xs text-red-600 border border-red-200 rounded-md px-2 py-1 hover:bg-red-50 inline-flex items-center gap-1">
                    <Trash2 className="w-3 h-3" /> Delete listing
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Admin;
