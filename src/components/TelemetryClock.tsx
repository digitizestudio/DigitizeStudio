"use client";

import React, { useEffect, useState } from "react";

interface TelemetryClockProps {
  tone?: "light" | "dark";
  suffix?: string;
}

export function TelemetryClock({ tone = "dark", suffix }: TelemetryClockProps) {
  const [timeStr, setTimeStr] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const dhaka = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setTimeStr(`${dhaka} BST`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const color =
    tone === "light" ? "var(--color-white-54)" : "var(--color-ink-50)";

  return (
    <div
      className="t-eyebrow"
      style={{
        color,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "0.7rem",
      }}
    >
      <span style={{ fontVariantNumeric: "tabular-nums" }}>
        {timeStr ? `LIVE ${timeStr}` : "DHAKA (UTC+6)"}
      </span>
      <span aria-hidden="true">·</span>
      <span>DHAKA / GLOBAL REMOTE</span>
      {suffix ? (
        <>
          <span aria-hidden="true">·</span>
          <span>{suffix}</span>
        </>
      ) : null}
    </div>
  );
}
