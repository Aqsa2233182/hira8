import "./globals.css";
import { ReactNode } from "react" 


export const metadata = {
  title: "Shining Next.js App",
  description: "A shiny Next.js 15 app with About & Contact pages",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-r from-pink-100 via-white to-blue-100 min-h-screen">
      
        <main className="max-w-5xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
