import Link from "next/link";
import StoreHeader from "@/components/StoreHeader";

export default function StoreShell({ children }: { children: React.ReactNode }) {
  return <div className="store-shell">
    <StoreHeader />
    <main className="store-main">{children}</main>
    <footer className="store-footer"><span>© BRIPP 2026</span><span>BUILT DIFFERENT.</span><Link href="/">BACK TO THE EXPERIENCE ↗</Link></footer>
  </div>;
}
