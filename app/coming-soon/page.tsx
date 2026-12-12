import type { Metadata } from "next";
import ComingSoonExperience from "@/components/ComingSoonExperience";

export const metadata: Metadata = {
  title: "BRIPP® — Coming Soon",
  description: "BRIPP. Built different. Coming soon.",
  robots: { index: false, follow: false },
};

export default function ComingSoonPage() {
  return <ComingSoonExperience />;
}
