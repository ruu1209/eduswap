import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../lib/api";
import { useAuth } from "../lib/auth";
import { toast } from "sonner";
import { Heart, MapPin, Eye, Flag, Phone, Mail, Trash2, Edit3 } from "lucide-react";

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, refresh } = useAuth();
  const [listing, setListing] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [contact, setContact] = useState(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("Inappropriate content");
  const [reportDetails, setReportDetails] = useState("");

  useEffect(() => {
    api.get(`/listings/${id}`).then((r) => setListing(r.data)).catch(() => toast.error("Listing not found"));
  }, [id]);

  if (!listing) return <div className="py-20 text-center text-sm text-gray-400">Loading…</div>;

  const isOwner = user && listing.seller_id === user.id;
  const isAdmin = user?.role === "admin";
  const saved = (user?.saved_listings || []).includes(listing.id);

  const onContact = async () => {
    if (!user) return toast.error("Please log in to contact seller");
    try {
      const res = await api.get(`/listings/${listing.id}/contact`);
      setContact(res.data);
    } catch {
      toast.error("Failed to fetch contact");
    }
  };

  const onSave = async () => {
    if (!user) return toast.error("Please log in to save");
    await api.post(`/listings/${listing.id}/save`);
    await refresh();
  };

  const onDelete = async () => {
    if (!window.confirm("Delete this listing?")) return;
    await api.delete(`/listings/${listing.id}`);
    toast.success("Deleted");
    navigate("/dashboard");
  };

  const onReport = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/listings/${listing.id}/report`, { reason: reportReason, details: reportDetails });
      toast.success("Report submitted");
      setReportOpen(false);
      setReportDetails("");
    } catch (e) {
      toast.error(e.response?.data?.detail || "Failed");
    }
  };

  const images = listing.images && listing.images.length ? listing.images : [
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80",
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8" data-testid="listing-detail-page">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-3">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <img src={images[activeImg]} alt={listing.title} className="w-full aspect-[4/3] object-cover" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 flex-wrap">
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-16 h-16 rounded-md overflow-hidden border ${activeImg === i ? "border-[#4A7C6F] ring-1 ring-[#4A7C6F]/20" : "border-gray-200"}`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>{listing.condition}</span>
            <span>·</span>
            <span>{listing.category}</span>
          </div>
          <h1 className="text-2xl font-semibold text-[#1a1a1a]">{listing.title}</h1>
          <div className="text-2xl font-semibold text-[#1a1a1a]">₹{listing.price}</div>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {listing.campus_location}</span>
            <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {listing.views} views</span>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-sm font-medium text-[#1a1a1a] mb-2">Description</p>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{listing.description}</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500">Seller</p>
            <Link to={`/seller/${listing.seller_id}`} className="text-sm font-medium text-[#1a1a1a] hover:text-[#4A7C6F] transition-colors">{listing.seller_name}</Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {isOwner || isAdmin ? (
              <>
                {isOwner && (
                  <Link to={`/edit/${listing.id}`} data-testid="edit-listing-btn" className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors inline-flex items-center gap-1.5">
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </Link>
                )}
                <button onClick={onDelete} data-testid="delete-listing-btn" className="bg-red-50 text-red-600 rounded-lg px-4 py-2 text-sm hover:bg-red-100 transition-colors inline-flex items-center gap-1.5">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </>
            ) : (
              <>
                <button onClick={onContact} data-testid="contact-seller-btn" className="bg-[#4A7C6F] text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-[#3d6a5e] transition-colors">
                  Contact seller
                </button>
                <button onClick={onSave} data-testid="save-detail-btn" className={`border rounded-lg px-4 py-2 text-sm inline-flex items-center gap-1.5 transition-colors ${saved ? "border-red-200 text-red-500 bg-red-50" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}>
                  <Heart className="w-3.5 h-3.5" fill={saved ? "currentColor" : "none"} /> {saved ? "Saved" : "Save"}
                </button>
                <button onClick={() => setReportOpen(!reportOpen)} data-testid="report-listing-btn" className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 transition-colors inline-flex items-center gap-1.5">
                  <Flag className="w-3.5 h-3.5" /> Report
                </button>
              </>
            )}
          </div>

          {contact && (
            <div className="bg-white border border-gray-200 rounded-lg p-4" data-testid="contact-info">
              <p className="text-sm font-medium text-[#1a1a1a] mb-2">Seller contact</p>
              <div className="space-y-1 text-sm text-gray-600">
                <p><span className="font-medium">Name:</span> {contact.name}</p>
                <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {contact.email}</p>
                {contact.phone && <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {contact.phone}</p>}
                {contact.branch && <p><span className="font-medium">Branch / Year:</span> {contact.branch} · {contact.year}</p>}
                {contact.hostel && <p><span className="font-medium">Hostel:</span> {contact.hostel}</p>}
              </div>
              <div className="mt-3 bg-amber-50 border border-amber-100 rounded-md p-2.5 text-xs text-amber-700">
                <span className="font-medium">Reminder:</span> Pay only after meeting in person on campus.
              </div>
            </div>
          )}

          {reportOpen && (
            <form onSubmit={onReport} data-testid="report-form" className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
              <p className="text-sm font-medium text-[#1a1a1a]">Report this listing</p>
              <select value={reportReason} onChange={(e) => setReportReason(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm">
                <option>Inappropriate content</option>
                <option>Scam / Fraud</option>
                <option>Spam</option>
                <option>Counterfeit</option>
                <option>Other</option>
              </select>
              <textarea
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                placeholder="Add details (optional)"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm min-h-[80px] focus:outline-none focus:border-[#4A7C6F]"
              />
              <button type="submit" className="bg-[#4A7C6F] text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-[#3d6a5e] transition-colors">Submit report</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListingDetail;
