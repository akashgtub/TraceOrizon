import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "TRACEORIZON — Siliconic Vision. Engineering Excellence.",
  description:
    "TRACEORIZON is an emerging technology initiative focused on building intelligent, secure and scalable solutions. Engineering Beyond Boundaries.",
  keywords: [
    "TRACEORIZON",
    "Artificial Intelligence",
    "AI Security",
    "DevSecOps",
    "MLOps",
    "Cloud Engineering",
    "Software Supply-Chain Security",
    "Technology Engineering",
  ],
  authors: [{ name: "TRACEORIZON" }],
  openGraph: {
    title: "TRACEORIZON — Think Beyond Limits. Engineer What Matters.",
    description:
      "TRACEORIZON is an emerging technology initiative focused on building intelligent, secure and scalable solutions. Guided by Siliconic Vision. Engineering Excellence.",
    type: "website",
    locale: "en_IN",
    siteName: "TRACEORIZON",
  },
  twitter: {
    card: "summary_large_image",
    title: "TRACEORIZON — Siliconic Vision. Engineering Excellence.",
    description:
      "Engineering Beyond Boundaries. Intelligent, secure and scalable technology solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5EBDD] text-[#292326]">
        {children}
      </body>
    </html>
  );
}
