import type { Metadata } from "next";
import { LandingPage } from "../components/landing/LandingPage";

export const metadata: Metadata = {
  title: "Reimagining the Future of Dementia Care",
  description:
    "Cognitive Care Assistant bridges biomedical engineering, artificial intelligence, and cognitive monitoring to empower caregivers and support individuals living with dementia.",
  alternates: { canonical: "/landing" },
};

/**
 * Always-visible public landing page. Unlike `/`, this route does not
 * redirect signed-in visitors, so the redesigned page can be reviewed
 * while a session is active.
 */
export default function LandingRoute() {
  return <LandingPage />;
}
