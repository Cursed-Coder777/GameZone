import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "On-Scroll Shape Morph | Codrops",
  description: "Demo of a morphing shape animation on scroll.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/eay5gla.css" />
      </head>
      <body className="min-h-full antialiased overflow-x-hidden w-screen">
        {children}
      </body>
    </html>
  );
}
