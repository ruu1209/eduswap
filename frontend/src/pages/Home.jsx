import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../lib/api";
import ListingCard from "../components/ListingCard";
import { useAuth } from "../lib/auth";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

const categoryStyles = [
  { name: "Notes", bg: "bg-[#E2ECE9]", text: "text-[#2C4A3E]", emoji: "📝" },
  { name: "Books", bg: "bg-[#F5ECE2]", text: "text-[#69421A]", emoji: "📚" },
  { name: "Electronics", bg: "bg-[#E2ECF5]", text: "text-[#244A6E]", emoji: "💻" },
  { name: "Food", bg: "bg-[#FCEAE8]", text: "text-[#802D24]", emoji: "🍕" },
  { name: "Accessories", bg: "bg-[#ECE6F5]", text: "text-[#4F2C7A]", emoji: "🎧" },
  { name: "Stationery", bg: "bg-[#E2F2EE]", text: "text-[#1B6150]", emoji: "✏️" },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    api.get("/listings?limit=8")
      .then((r) => {
        if (Array.isArray(r.data)) {
          setFeatured(r.data);
        } else if (Array.isArray(r.data.listings)) {
          setFeatured(r.data.listings);
        } else {
          setFeatured([]);
        }
      })
      .catch(() => setFeatured([]));
  }, []);

  const toggleSave = async (id) => {
    if (!user) return toast.error("Please log in to save items");
    try {
      const res = await api.post(`/listings/${id}/save`);
      toast.success(res.data.action === "saved" ? "Saved!" : "Removed");
    } catch {
      toast.error("Failed");
    }
  };

  return (
    <div data-testid="home-page" className="pb-12">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-semibold text-[#E07A5F]">
              Only for VIT students
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#2C3531] leading-tight">
              Buy and sell stuff <br />on campus.
            </h1>
            <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-lg">
              A friendly, hand-made marketplace for VITians. Find textbooks, lab kits, electronics, and hostel essentials from people you share a campus with.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/marketplace"
                data-testid="hero-browse-button"
                className="bg-[#4A7C6F] text-white rounded-full px-6 py-3 text-sm font-medium hover:bg-[#3d6a5e] transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                Browse marketplace <ArrowRight className="w-4 h-4" />
              </Link>
              {!user && (
                <Link
                  to="/register"
                  data-testid="hero-signup-button"
                  className="border border-[#E6E4E0] text-[#2C3531] bg-white rounded-full px-6 py-3 text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Sign up with VIT email
                </Link>
              )}
              {user && (
                <Link
                  to="/create"
                  data-testid="hero-sell-button"
                  className="border border-[#E6E4E0] text-[#2C3531] bg-white rounded-full px-6 py-3 text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Sell something
                </Link>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 pt-2">
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#E07A5F]"></span> VIT email verified</span>
              <span>·</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#4A7C6F]"></span> Meet on campus, pay in person</span>
              <span>·</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span> Free to use</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-[#E6E4E0] rounded-3xl p-3 shadow-sm">
              <img
                src="/students.png"
                alt="VIT students collaborating"
                className="w-full aspect-[4/3] object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-[#2C3531]">Categories</h2>
          <Link to="/marketplace" className="text-sm text-gray-500 hover:text-[#4A7C6F] transition-colors font-medium">View all</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoryStyles.map((c) => (
            <Link
              key={c.name}
              to={`/marketplace?category=${encodeURIComponent(c.name)}`}
              data-testid={`category-${c.name.toLowerCase()}`}
              className={`border border-[#E6E4E0] rounded-2xl p-6 text-center ${c.bg} hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col items-center justify-center gap-3`}
            >
              <span className="text-3xl filter drop-shadow-sm">{c.emoji}</span>
              <span className={`font-semibold text-sm ${c.text}`}>{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest listings */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-[#2C3531]">Recent listings</h2>
          <Link to="/marketplace" className="text-sm text-gray-500 hover:text-[#4A7C6F] transition-colors font-medium">See all</Link>
        </div>
        {featured.length === 0 ? (
          <div className="bg-white border border-[#E6E4E0] rounded-2xl p-10 text-center">
            <p className="text-gray-500 text-sm">No listings yet — be the first to post something.</p>
            {user && (
              <Link to="/create" className="mt-4 inline-block text-sm text-[#4A7C6F] font-medium hover:underline">Post a listing</Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.isArray(featured) &&
              featured.map((l) => (
                <ListingCard key={l.id} listing={l} onToggleSave={user ? toggleSave : undefined} />
              ))}
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="border-t border-[#E6E4E0] bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-lg font-bold text-[#2C3531] mb-8">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { t: "Verified students only", d: "Sign up with your @vitstudent.ac.in email. Every account passes secure verification before posting or browsing." },
              { t: "No online payments", d: "Prices are reference only. You meet offline in public spots on campus and pay cash or UPI in person — keeping it secure." },
              { t: "Community moderated", d: "Spam or violating posts get reviewed and cleared immediately by moderators to keep the board helpful." },
            ].map((b) => (
              <div key={b.t} className="space-y-2">
                <p className="text-sm font-semibold text-[#2C3531] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E07A5F]"></span>
                  {b.t}
                </p>
                <p className="text-sm text-gray-500 leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
