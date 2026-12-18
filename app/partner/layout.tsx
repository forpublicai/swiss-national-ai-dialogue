import type { CSSProperties, ReactNode } from "react";

const PARTNER_TOKENS = {
  "--secondary": "#2563eb",
  "--secondary-foreground": "#ffffff",
  "--muted-foreground": "oklch(0.44 0.02 265)",
} as CSSProperties;

export default function PartnerLayout({ children }: { children: ReactNode }) {
  return (
    <div
      data-theme="default"
      style={PARTNER_TOKENS}
      className="bg-background text-foreground min-h-screen"
    >
      {children}
    </div>
  );
}
