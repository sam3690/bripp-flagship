import type { Metadata } from "next";
import "./globals.css";
import { StorefrontProvider } from "@/components/StorefrontProvider";
import GlobalCartAccess from "@/components/GlobalCartAccess";
export const metadata: Metadata = {
  title: "BRIPP — Built Different",
  description: "An independent expression of form, movement and identity.",
  metadataBase: new URL("https://bripp.shop")
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StorefrontProvider>{children}<GlobalCartAccess /></StorefrontProvider></body></html>;
}