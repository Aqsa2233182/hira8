// src/app/contact/page.tsx
"use client";
import React from "react";

const ContactPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="text-4xl font-bold text-indigo-600">Contact Us</h1>
      <p className="text-lg text-gray-700">
        Email: <span className="font-semibold">info@example.com</span>
      </p>
      <form className="w-full max-w-md grid gap-3">
        <input className="p-3 border rounded focus:ring-2 focus:ring-blue-400" placeholder="Your name" />
        <input className="p-3 border rounded focus:ring-2 focus:ring-blue-400" placeholder="Your email" />
        <textarea className="p-3 border rounded focus:ring-2 focus:ring-blue-400" rows={4} placeholder="Message" />
        <button type="button" className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-2 rounded shadow">
          Send (demo)
        </button>
      </form>
    </div>
  );
};

export default ContactPage;
