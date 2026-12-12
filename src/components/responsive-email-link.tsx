import type { AnchorHTMLAttributes } from "react";

type ResponsiveEmailLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel"> & {
  email: string;
};

export function ResponsiveEmailLink({ email, children, ...props }: ResponsiveEmailLinkProps) {
  return (
    <a {...props} href={`mailto:${email}`}>
      {children}
    </a>
  );
}
