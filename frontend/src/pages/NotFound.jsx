import React from "react";
import { Link, useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();
  const isUnauthorized = location.state?.unauthorized;
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10" data-testid="notfound-page">
      <div className="text-center max-w-sm">
        <p className="text-5xl font-semibold text-gray-200">
          {isUnauthorized ? "401" : "404"}
        </p>
        <h1 className="text-lg font-medium text-[#1a1a1a] mt-3">
          {isUnauthorized ? "Not allowed" : "Page not found"}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          {isUnauthorized
            ? "Only verified VIT students can access this page."
            : "The page you're looking for doesn't exist or has been moved."}
        </p>
        <Link to="/" className="mt-5 inline-block text-sm text-[#4A7C6F] font-medium hover:underline">
          Go home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
