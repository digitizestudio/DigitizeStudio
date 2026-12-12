import React, { Suspense } from "react";
import type { Metadata } from "next";
import { WorkDirectoryClient } from "@/components/WorkDirectoryClient";

export const metadata: Metadata = {
  title: "Case Studies — Digitize Studio Digital Marketing",
  description:
    "Verified digital marketing case studies across Meta & Google Ads scaling, CRO funnels, B2B ABM, commercial SEO, Klaviyo retention, and server-side attribution.",
};

export default function WorkPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#f6f6f6" }} />}>
      <WorkDirectoryClient />
    </Suspense>
  );
}
