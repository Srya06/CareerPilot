import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Career Companion",
  description:
    "Find real fresher jobs, know why you fit, fix what is missing, apply with confidence.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-dvh flex flex-col bg-background text-text font-sans">
        {children}
      </body>
    </html>
  );
}
