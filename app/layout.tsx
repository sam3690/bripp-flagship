import type { Metadata } from "next";
import "./globals.css";
import { StorefrontProvider } from "@/components/StorefrontProvider";
import GlobalCartAccess from "@/components/GlobalCartAccess";
export const metadata: Metadata = {
  title: "BRIPP Built Different",
  description: "An independent expression of form, movement and identity.",
  metadataBase: new URL("https://bripp.shop"),
  icons: {
    icon: "/12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg",
    shortcut: "/12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg",
    apple: "/12-10-26-BRIPP brand media/Untitled design (1)/bripp-logo-1x1.svg"
  }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StorefrontProvider>{children}<GlobalCartAccess /></StorefrontProvider></body></html>;
}