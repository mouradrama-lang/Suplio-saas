import type { Metadata } from "next";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import DemoBanner from "@/components/layout/demo-banner";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SUPLIO — Connect. Supply. Grow.",
    template: "%s | SUPLIO",
  },
  description:
    "SUPLIO est la marketplace B2B algérienne qui connecte commerçants et fournisseurs vérifiés. Catalogues, comparaison d'offres et commandes en un seul endroit.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col">
        <CartProvider>
          <DemoBanner />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
