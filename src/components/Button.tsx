"use client";

import React from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost" | "inverted" | "ghost-dark";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  block?: boolean;
  rightLabel?: string;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

export type StudioButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  variant = "primary",
  block = false,
  rightLabel,
  className = "",
  children,
  ...rest
}: StudioButtonProps) {
  const classes = [
    "btn",
    `btn--${variant}`,
    block ? "btn--block" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      <span className="btn__dot" aria-hidden="true" />
      <span className="btn__labels">
        <span className="btn__label-main">{children}</span>
        {rightLabel ? (
          <span
            className="t-mono btn__label-right"
            style={{ fontSize: "1.2rem", opacity: 0.85 }}
          >
            {rightLabel}
          </span>
        ) : null}
      </span>
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, target, rel, onClick } = rest;
    return (
      <Link href={href} target={target} rel={rel} onClick={onClick} className={classes}>
        {inner}
      </Link>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? "button"} {...buttonProps} className={classes}>
      {inner}
    </button>
  );
}
