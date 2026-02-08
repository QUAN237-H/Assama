import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Assama - Global Business Solutions",
  description: "Your trusted partner for global business solutions. Expert import-export services, China sourcing, logistics support, and business consulting.",
  icons: {
    icon: "/image/assama_logo.png",
    shortcut: "/image/assama_logo.png",
    apple: "/image/assama_logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
