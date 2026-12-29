import {
  Activity,
  Anchor,
  Layers,
  Scissors,
  Shield,
  Smile,
  Sparkles,
  Sun,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

export function EkdantLogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill="#FFFFFF" stroke="#1B4F91" strokeWidth="2.5" />
      <path
        d="M16.5 14.5C13.5 14.5 11.5 17 11.8 20.6C12.2 25 14.8 31.8 17.5 34.5C18.6 35.6 19.7 34.7 20.3 32.3C21 29.4 22.1 26.8 24 26.8C25.9 26.8 27 29.4 27.7 32.3C28.3 34.7 29.4 35.6 30.5 34.5C33.2 31.8 35.8 25 36.2 20.6C36.5 17 34.5 14.5 31.5 14.5C28.8 14.5 26.4 16.1 24 16.1C21.6 16.1 19.2 14.5 16.5 14.5Z"
        stroke="#1B4F91"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 18.2C15.8 18.5 14.9 19.9 15.1 21.8C15.4 24.4 16.8 28 18.2 30.2"
        stroke="#0EA5C6"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GoogleGIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.58.81 1.98.88 2.12.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.28 2.3 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.68-.17 1.36z" />
    </svg>
  );
}

export function ServiceIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: ServiceItem["icon"];
  className?: string;
}) {
  switch (icon) {
    case "activity":
      return <Activity className={className} aria-hidden="true" />;
    case "anchor":
      return <Anchor className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "sun":
      return <Sun className={className} aria-hidden="true" />;
    case "smile":
      return <Smile className={className} aria-hidden="true" />;
    case "shield":
      return <Shield className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "scissors":
      return <Scissors className={className} aria-hidden="true" />;
  }
}
