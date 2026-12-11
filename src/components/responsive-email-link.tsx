"use client";

import { useEffect, useState, type AnchorHTMLAttributes } from "react";

type ResponsiveEmailLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel"> & {
  email: string;
  desktopHref: string;
};

export function ResponsiveEmailLink({ email, desktopHref, children, ...props }: ResponsiveEmailLinkProps) {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => setIsMobile(mediaQuery.matches);

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  return (
    <a
      {...props}
      href={isMobile ? `mailto:${email}` : desktopHref}
      target={isMobile ? undefined : "_blank"}
      rel={isMobile ? undefined : "noopener noreferrer"}
    >
      {children}
    </a>
  );
}
