import type { Metadata } from "next";
import ComingSoonExperience from "@/components/ComingSoonExperience";

export const metadata: Metadata = {
  title: "Coming Soon — BRIPP",
  description: "A new independent label. Built different. Coming soon from Karachi."
};

export default function ComingSoonPage() {
  return <ComingSoonExperience />;
}
