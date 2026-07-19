import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  const description = "Whimsical gifts and uncommon home finds in Ocean Shores, Washington.";

  return {
    metadataBase,
    title: {
      default: "The Celtic Sunflower",
      template: "%s | The Celtic Sunflower",
    },
    description,
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
    openGraph: {
      type: "website",
      siteName: "The Celtic Sunflower",
      title: "The Celtic Sunflower",
      description,
      images: [{ url: new URL("/og.png", metadataBase).toString(), width: 1200, height: 627, alt: "The Celtic Sunflower in Ocean Shores, Washington" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "The Celtic Sunflower",
      description,
      images: [new URL("/og.png", metadataBase).toString()],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
