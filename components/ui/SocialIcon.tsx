import { Globe, Mail } from "lucide-react";
import type { SocialLink } from "@/types";

/** Brand marks drawn inline (lucide no longer ships brand icons). */
export function SocialIcon({ icon, className = "size-5" }: { icon: SocialLink["icon"]; className?: string }) {
  switch (icon) {
    case "mail":
      return <Mail className={className} aria-hidden />;
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
        </svg>
      );
    case "behance":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M8.2 11.3c.9-.4 1.5-1.2 1.5-2.4 0-2.2-1.6-2.8-3.5-2.8H1v11.8h5.4c2 0 3.9-1 3.9-3.3 0-1.4-.7-2.6-2.1-3.3ZM3.4 8.1h2.3c.9 0 1.6.2 1.6 1.2 0 .9-.6 1.2-1.4 1.2H3.4V8.1Zm2.5 7.9H3.4v-3.2h2.6c1 0 1.7.4 1.7 1.6 0 1.2-.8 1.6-1.8 1.6ZM16.6 9.2c-2.6 0-4.4 2-4.4 4.5 0 2.6 1.7 4.4 4.4 4.4 2 0 3.3-.9 4-2.9h-2c-.3.7-1.1 1.1-1.9 1.1-1.3 0-2.1-.8-2.1-2.2h6.1c.2-2.7-1.3-4.9-4.1-4.9Zm-2 3.6c.1-1.1.8-1.8 1.9-1.8 1.1 0 1.7.7 1.8 1.8h-3.7ZM14.4 6.6h4.8v1.2h-4.8z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
        </svg>
      );
    default:
      return <Globe className={className} aria-hidden />;
  }
}
