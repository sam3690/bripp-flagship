import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "BRIPP — Built Different",
  description: "An independent expression of form, movement and identity.",
  metadataBase: new URL("https://bripp.shop")
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}