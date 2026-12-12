import React from "react";
import type { Metadata } from "next";
import { BlogIndexClient } from "@/components/BlogIndexClient";

export const metadata: Metadata = {
  title: "Growth Journal & Playbooks — Digitize Studio",
  description:
    "Field notes on Meta Ads scaling, Google Ads OCI bidding, Server-Side GTM attribution, Klaviyo retention, commercial SEO, and CRO testing.",
};

export default function BlogPage() {
  return <BlogIndexClient />;
}
