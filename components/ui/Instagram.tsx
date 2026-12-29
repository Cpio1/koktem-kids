import type { ReactNode } from "react";
import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";

/* В lucide-react нет логотипов брендов, поэтому значок нарисован отдельно. */
export const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><path d="M17.3 6.7h.01" strokeWidth="2.6" />
  </svg>
);

export function InstagramLink({ children, className }: { children: ReactNode; className?: string }) {
  const { t } = useI18n();
  return (
    <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={className}>
      <InstagramIcon />{children}<span className="sr-only"> ({t.ui.newTab})</span>
    </a>
  );
}
