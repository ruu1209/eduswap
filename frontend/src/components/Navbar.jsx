import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { LogOut, User, Plus, Search, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [q, setQ] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const onSearch = (e) => {
    e.preventDefault();
    navigate(`/marketplace?q=${encodeURIComponent(q)}`);
    setMobileOpen(false);
  };

  const isActive = (p) => location.pathname === p;

  return (
    <nav
      data-testid="navbar"
      className="sticky top-0 z-50 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E6E4E0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          data-testid="logo-link"
          className="flex items-center gap-1.5 font-bold text-xl tracking-tight text-[#2C3531] hover:opacity-90 transition-opacity"
        >
          <span className="bg-[#A7F3D0] border border-black rounded-md px-2 py-0.5 text-black font-semibold text-sm">
            Edu
          </span>
          <span className="text-[#2C3531] font-bold">Swap</span>
        </Link>

        <form
          onSubmit={onSearch}
          className="hidden md:flex flex-1 max-w-md"
          data-testid="navbar-search-form"
        >
          <div className="flex w-full relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search notes, books, gadgets..."
              data-testid="navbar-search-input"
              className="w-full bg-[#FAF9F6] border border-[#E6E4E0] rounded-full pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-[#4A7C6F] focus:ring-1 focus:ring-[#4A7C6F]/20 transition-all"
            />
            <button type="submit" data-testid="navbar-search-button" className="hidden">Search</button>
          </div>
        </form>

        <div className="hidden md:flex items-center gap-2">
          <Link
            to="/marketplace"
            data-testid="nav-marketplace"
            className={`px-3 py-2 text-sm font-medium rounded-full transition-colors ${isActive("/marketplace") ? "bg-[#FAF9F6] text-[#2C3531] border border-[#E6E4E0]" : "text-gray-600 hover:text-[#2C3531]"}`}
          >
            Browse
          </Link>
          {user ? (
            <>
              <Link
                to="/create"
                data-testid="nav-create"
                className="bg-[#4A7C6F] text-white rounded-full px-4 py-2 text-sm font-medium hover:bg-[#3d6a5e] transition-colors flex items-center gap-1 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" /> Sell
              </Link>
              <Link
                to="/dashboard"
                data-testid="nav-dashboard"
                className={`px-3 py-2 text-sm font-medium rounded-full transition-colors flex items-center gap-1 ${isActive("/dashboard") ? "bg-[#FAF9F6] text-[#2C3531] border border-[#E6E4E0]" : "text-gray-600 hover:text-[#2C3531]"}`}
              >
                <User className="w-3.5 h-3.5" /> Dashboard
              </Link>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  data-testid="nav-admin"
                  className="px-3 py-2 text-sm text-gray-600 hover:text-[#2C3531] rounded-full transition-colors"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={() => { logout(); navigate("/"); }}
                data-testid="nav-logout"
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full transition-colors"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                data-testid="nav-login"
                className="px-4 py-2 text-sm text-gray-600 hover:text-[#2C3531] rounded-full transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/register"
                data-testid="nav-register"
                className="bg-[#4A7C6F] text-white rounded-full px-5 py-2 text-sm font-medium hover:bg-[#3d6a5e] transition-colors shadow-sm"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden p-2 text-gray-500 hover:text-gray-700 rounded-full"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-testid="mobile-menu-toggle"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E6E4E0] bg-[#FAF9F6] px-4 py-4 space-y-3" data-testid="mobile-menu">
          <form onSubmit={onSearch} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search..."
              className="w-full bg-white border border-[#E6E4E0] rounded-full pl-9 pr-4 py-2 text-sm"
            />
          </form>
          <Link to="/marketplace" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-gray-700">Browse</Link>
          {user ? (
            <>
              <Link to="/create" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-gray-700">Sell something</Link>
              <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-gray-700">Dashboard</Link>
              {user.role === "admin" && (
                <Link to="/admin" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-gray-700">Admin</Link>
              )}
              <button onClick={() => { logout(); navigate("/"); setMobileOpen(false); }} className="block py-1.5 text-sm text-gray-500">Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-gray-700">Log in</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-[#4A7C6F] font-medium">Sign up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
