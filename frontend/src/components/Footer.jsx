import React from "react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer data-testid="footer" className="border-t border-[#E6E4E0] bg-white mt-16">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <Link
          to="/"
          className="flex items-center gap-1.5 font-bold text-lg tracking-tight text-[#2C3531]"
        >
          <span className="bg-[#A7F3D0] border border-black rounded-md px-1.5 py-0.5 text-black font-semibold text-xs">
            Edu
          </span>
          <span className="text-[#2C3531] font-bold">Swap</span>
        </Link>
        <p className="text-sm text-gray-500 mt-3 leading-relaxed">
          A friendly campus marketplace built for VIT students. Buy, sell, and pass on books, notes, electronics, and hostel essentials safely within the community.
        </p>
      </div>
      <div>
        <p className="text-sm font-semibold text-[#2C3531] mb-3">Explore</p>
        <ul className="space-y-2 text-sm">
          <li><Link to="/marketplace" className="text-gray-500 hover:text-[#4A7C6F] transition-colors">Marketplace</Link></li>
          <li><Link to="/about" className="text-gray-500 hover:text-[#4A7C6F] transition-colors">About the project</Link></li>
          <li><Link to="/rules" className="text-gray-500 hover:text-[#4A7C6F] transition-colors">Campus rules</Link></li>
        </ul>
      </div>
      <div>
        <p className="text-sm font-semibold text-[#2C3531] mb-3">Stay safe</p>
        <ul className="space-y-2 text-sm text-gray-500">
          <li>Meet on the VIT campus, in public.</li>
          <li>Never pay online beforehand.</li>
          <li>Report suspicious listings.</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-[#E6E4E0] py-6 text-center text-xs text-gray-400">
      © 2025 eduswap. Built for VITians · Developed by Runjan Bawa
    </div>
  </footer>
);

export default Footer;
