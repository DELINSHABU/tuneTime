import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "TuneTime - Music Teacher Booking & Hub",
  description: "Connect with music instructors for classes. Learn piano, guitar, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${manrope.variable} font-sans antialiased min-h-screen`}
        style={{ fontFamily: 'var(--font-manrope)' }}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
