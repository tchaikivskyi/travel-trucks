import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@components/Header/Header";
import ReduxProvider from "@/components/ReduxProvider/ReduxProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Travel Trucks",
  description: "Campers of your dreams",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <ReduxProvider>
          <Header />
          <main className="page">
            <section className="section">
              {children}
            </section>
          </main>
        </ReduxProvider>
      </body>
    </html>
  );
}