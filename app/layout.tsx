import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JG University — Education for Innovation & Excellence",
  description:
    "JG University offers 60+ undergraduate, postgraduate, and doctoral programs in engineering, management, law, and sciences. UGC approved, NAAC accredited institution in Gujarat, India with 95% placement rate and global partnerships.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-ink-900 text-cream-50 font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
