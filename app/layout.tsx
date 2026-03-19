import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lue's Painting & Handyman",
  description:
    "Professional painting and handyman services. Quality is not an option — it's our goal. Affordable prices and free estimates.",
  openGraph: {
    title: "Lue's Painting & Handyman",
    description:
      "Professional painting and handyman services. Quality craftsmanship at affordable prices. Free estimates.",
    images: [
      {
        url: "https://images.pexels.com/photos/8961438/pexels-photo-8961438.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&dpr=2",
        width: 1200,
        height: 630,
        alt: "Lue's Painting & Handyman — Professional painting services",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark-950 text-white antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
