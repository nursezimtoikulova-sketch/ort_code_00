import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/onest";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProfileInit } from "@/components/ProfileInit";

export const metadata: Metadata = {
  title: {
    default: "ЖРТ Академия — ОРТга кыргызча даярдык",
    template: "%s · ЖРТ Академия",
  },
  description:
    "9–11-класстар үчүн ЖРТ (ОРТ) га кыргыз тилинде даярдык: математика, окуп түшүнүү жана кыргыз тили боюнча түшүнүктүү сабактар жана расмий форматтагы тесттер.",
  keywords: ["ЖРТ", "ОРТ", "тест", "математика", "кыргыз тили", "окуп түшүнүү", "даярдык"],
};

export const viewport: Viewport = {
  themeColor: "#0b1230",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ky">
      <body className="min-h-screen">
        <ProfileInit />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
