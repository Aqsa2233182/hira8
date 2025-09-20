// src/app/page.tsx
"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-6">
      <img
        src="https://via.placeholder.com/1000x400.png?text=Shining+Hero"
        alt="Hero"
        className="w-full max-w-4xl rounded-2xl shadow-2xl object-cover"
      />
      <h1 className="text-5xl font-extrabold text-blue-700 text-center">
        Welcome to the Shining Next.js Site
      </h1>
      <p className="text-lg text-gray-700 text-center max-w-2xl">
        یہ ایک سادہ مگر stylish Next.js 15 + TypeScript + Tailwind CSS ویب سائٹ ہے۔
      </p>
    </div>
  );
};

export default HomePage;
