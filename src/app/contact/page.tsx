import React from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact & Growth Audit — Digitize Studio",
  description:
    "Request a direct 24-hour teardown of your ad accounts, landing funnel, SEO architecture, and server-side attribution with Digitize Studio.",
};

export default function ContactPage() {
  return <ContactClient />;
}
