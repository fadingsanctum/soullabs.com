import type { Metadata } from "next";
import "./globals.css";
import { ClientLayout } from "@/components/client-layout";

export const metadata: Metadata = {
  title: "SOUL Labs — Create something memorable.",
  description:
    "Free software, open source projects, and creative experiments. No ads. No subscriptions. Maximum sleep deprivation.",
  keywords: [
    "SOUL Labs",
    "open source",
    "free software",
    "audio mixer",
    "image editor",
    "terminal emulator",
    "AI tools",
    "creative software",
  ],
  openGraph: {
    title: "SOUL Labs",
    description: "Create something memorable.",
    type: "website",
    siteName: "SOUL Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "SOUL Labs",
    description: "Create something memorable.",
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-bg">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
