import type { Metadata } from "next";
import "./globals.css";
import QRScanner from "@/components/QRScanner";
import { DataProvider } from "@/lib/DataContext";

export const metadata: Metadata = {
  title: "FleetManager — Evidencia pracovných plošín",
  description: "Prototyp PWA aplikácie pre evidenciu 250 pracovných plošín",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk">
      <body className="antialiased min-h-screen">
        <DataProvider>
          {children}
          <QRScanner />
        </DataProvider>
      </body>
    </html>
  );
}
