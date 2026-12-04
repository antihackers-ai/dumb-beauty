import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, Inter } from "next/font/google";
import CartProvider from "@/components/CartProvider";
import Header from "@/components/Header";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "DumbBeauty · Look like you tried. Even if you didn't.",
  description: "A sample beauty store by Antihackers, with security mistakes left in on purpose.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="sample-banner">
          <strong>Sample</strong> DumbBeauty isn&apos;t a real store. It&apos;s an Antihackers demo with security
          mistakes left in on purpose. Don&apos;t enter real details.
        </div>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container footer-inner">
              <div>
                <span className="wordmark">
                  Dumb<span>Beauty</span>
                </span>
                <p className="muted">Look like you tried. Even if you didn&apos;t.</p>
              </div>
              <p className="muted small">
                A sample store by Antihackers. Every product, review and order here is made up.
              </p>
            </div>
          </footer>
        </CartProvider>
        <Script src="/static/app.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
