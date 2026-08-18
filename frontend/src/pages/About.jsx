import React from "react";
import { Link } from "react-router-dom";

const About = () => (
  <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12" data-testid="about-page">
    <h1 className="text-2xl font-semibold text-[#1a1a1a] mb-2">About EduSwap</h1>
    <p className="text-gray-500 leading-relaxed mb-8">
      EduSwap is a peer-to-peer marketplace made for VIT students. Buy and sell notes, books, gadgets, stationery, food and more — within your campus community.
    </p>

    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium text-[#1a1a1a]">Verified students only</h3>
        <p className="text-sm text-gray-500 mt-1">Every account is verified with a one-time password sent to a @vitstudent.ac.in email. No outsiders, no bots.</p>
      </div>
      <div>
        <h3 className="text-sm font-medium text-[#1a1a1a]">Made for student life</h3>
        <p className="text-sm text-gray-500 mt-1">Categories tailored for campus — class notes, second-hand books, lab kits, hostel essentials, snacks and more.</p>
      </div>
      <div>
        <h3 className="text-sm font-medium text-[#1a1a1a]">Pay offline, in person</h3>
        <p className="text-sm text-gray-500 mt-1">Prices are listed for reference only. You meet face-to-face on campus and pay offline — no online payments, no fraud risk.</p>
      </div>
      <div>
        <h3 className="text-sm font-medium text-[#1a1a1a]">Built by students</h3>
        <p className="text-sm text-gray-500 mt-1">Created as a side project to make student life easier. Lightweight, fast, and ad-free.</p>
      </div>
    </div>

    <div className="mt-10 bg-amber-50 border border-amber-100 rounded-lg p-5">
      <p className="text-sm font-medium text-amber-800 mb-2">How the VIT-only access works</p>
      <ol className="space-y-1.5 text-sm text-amber-700 list-decimal pl-5">
        <li>Sign up with your @vitstudent.ac.in email. Other emails are rejected.</li>
        <li>We send a 6-digit code to your VIT inbox.</li>
        <li>After verification, you can browse, post, save listings and contact other students.</li>
        <li>Reports and moderation are handled by EduSwap admins.</li>
      </ol>
      <Link to="/register" className="inline-block mt-4 text-sm text-[#4A7C6F] font-medium hover:underline">Get started →</Link>
    </div>
  </div>
);

export default About;
