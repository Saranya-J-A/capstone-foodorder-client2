import React from "react";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      {children}
    </div>
  );
}
