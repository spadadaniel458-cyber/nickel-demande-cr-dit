import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Démo — Interface de carte",
  description: "Prototype visuel non officiel, sans collecte de données.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
