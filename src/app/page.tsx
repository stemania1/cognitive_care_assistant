import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { LandingPage } from "./components/landing/LandingPage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Reimagining the Future of Dementia Care",
  description:
    "Cognitive Care Assistant bridges biomedical engineering, artificial intelligence, and cognitive monitoring to empower caregivers and support individuals living with dementia.",
  alternates: { canonical: "/" },
};

/**
 * Public homepage. Signed-in users keep their existing path into the app.
 * Signed-out visitors see the Conrad Challenge landing page without an account.
 */
export default async function Home() {
  if (process.env.CLERK_SECRET_KEY) {
    const { userId } = await auth();
    if (userId) {
      redirect("/dashboard");
    }
  }
  return <LandingPage />;
}
