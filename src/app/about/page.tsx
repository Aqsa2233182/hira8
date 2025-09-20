// src/app/about/page.tsx
"use client";
import React from "react";

const AboutPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-4xl font-bold text-indigo-600">About Us</h1>
      <p className="text-lg text-gray-700 max-w-2xl text-center">
        ہم ایک sample shining Next.js ویب سائٹ کے بارے میں ہیں۔ Tailwind CSS کے ذریعے بہت آسانی سے stylish pages بن سکتے ہیں۔
      </p>
    </div>
  );
};

export default AboutPage;
