import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../lib/api";
import ListingCard from "../components/ListingCard";
import { useAuth } from "../lib/auth";
import { toast } from "sonner";

const Marketplace = () => {
  const { user, refresh } = useAuth();
  const [params, setParams] = useSearchParams();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState({ categories: [], conditions: [] });

  const q = params.get("q") || "";
  const category = params.get("category") || "All";
  const sort = params.get("sort") || "newest";
  const minPrice = params.get("min") || "";
  const maxPrice = params.get("max") || "";

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const r = await api.get("/categories");
        setMeta({
          categories: Array.isArray(r.data?.categories) ? r.data.categories : [],
          conditions: Array.isArray(r.data?.conditions) ? r.data.conditions : [],
        });
      } catch (err) {
        console.error("Categories error:", err);
        setMeta({ categories: [], conditions: [] });
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const qs = new URLSearchParams();
      if (q) qs.set("q", q);
      if (category && category !== "All") qs.set("category", category);
      if (sort) qs.set("sort", sort);
      if (minPrice) qs.set("min_price", minPrice);
      if (maxPrice) qs.set("max_price", maxPrice);
      try {
        const res = await api.get(`/listings?${qs.toString()}`);
        setListings(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Listings error:", err);
        setListings([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [q, category, sort, minPrice, maxPrice]);

  const setParam = (k, v) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    setParams(next);
  };

  const toggleSave = async (id) => {
    if (!user) return toast.error("Please log in to save items");
    try {
      await api.post(`/listings/${id}/save`);
      await refresh();
    } catch {
      toast.error("Failed");
    }
  };

  const savedSet = new Set(user?.saved_listings || []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8" data-testid="marketplace-page">
      <h1 className="text-xl font-semibold text-[#1a1a1a] mb-6">Marketplace</h1>

      <div className="flex flex-wrap gap-3 items-center mb-6">
        <select
          value={category}
          onChange={(e) => setParam("category", e.target.value === "All" ? "" : e.target.value)}
          data-testid="filter-category"
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#4A7C6F]"
        >
          <option value="All">All categories</option>
          {Array.isArray(meta.categories) && meta.categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Min ₹"
          value={minPrice}
          onChange={(e) => setParam("min", e.target.value)}
          data-testid="filter-min-price"
          className="border border-gray-200 rounded-lg px-3 py-2 w-24 text-sm focus:outline-none focus:border-[#4A7C6F]"
        />
        <input
          type="number"
          placeholder="Max ₹"
          value={maxPrice}
          onChange={(e) => setParam("max", e.target.value)}
          data-testid="filter-max-price"
          className="border border-gray-200 rounded-lg px-3 py-2 w-24 text-sm focus:outline-none focus:border-[#4A7C6F]"
        />

        <select
          value={sort}
          onChange={(e) => setParam("sort", e.target.value)}
          data-testid="filter-sort"
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white ml-auto focus:outline-none focus:border-[#4A7C6F]"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>

      {q && (
        <p className="mb-4 text-sm text-gray-500">
          Results for <span className="font-medium text-[#1a1a1a]">"{q}"</span>
          <button onClick={() => setParam("q", "")} className="ml-2 text-[#4A7C6F] hover:underline">clear</button>
        </p>
      )}

      {loading ? (
        <div className="py-20 text-center text-sm text-gray-400">Loading...</div>
      ) : !Array.isArray(listings) || listings.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center" data-testid="no-results">
          <p className="text-sm font-medium text-[#1a1a1a] mb-1">No listings found</p>
          <p className="text-sm text-gray-500">Try a different category or clear your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" data-testid="listings-grid">
          {Array.isArray(listings) && listings.map((l) => (
            <ListingCard key={l.id} listing={l} onToggleSave={user ? toggleSave : undefined} saved={savedSet.has(l.id)} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Marketplace;