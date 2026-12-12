"use client";

import React, { createContext, useContext, useState } from "react";
import type { CurrencyCode } from "@/data/studio";

interface InquiryContextData {
  subject?: string;
  budgetHint?: string;
}

interface StudioContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  inquiryOpen: boolean;
  inquiryContext: InquiryContextData;
  openInquiry: (ctx?: InquiryContextData) => void;
  closeInquiry: () => void;
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  savedSlugs: string[];
  toggleSaved: (slug: string) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState<InquiryContextData>({});
  const [searchOpen, setSearchOpen] = useState(false);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  const openInquiry = (ctx?: InquiryContextData) => {
    setInquiryContext(ctx ?? {});
    setInquiryOpen(true);
  };

  const closeInquiry = () => setInquiryOpen(false);
  const openSearch = () => setSearchOpen(true);
  const closeSearch = () => setSearchOpen(false);

  const toggleSaved = (slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  return (
    <StudioContext.Provider
      value={{
        currency,
        setCurrency,
        inquiryOpen,
        inquiryContext,
        openInquiry,
        closeInquiry,
        searchOpen,
        openSearch,
        closeSearch,
        savedSlugs,
        toggleSaved,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error("useStudio must be used within StudioProvider");
  return ctx;
}
