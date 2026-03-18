import type { Service } from "../../data/site";

export default function Icon({
  name,
  className,
}: {
  name: Service["icon"] | "spark";
  className?: string;
}) {
  const common = "h-5 w-5";
  const cls = className ? `${common} ${className}` : common;

  switch (name) {
    case "helmet":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 14a8 8 0 0 1 16 0v3H4v-3Z" />
          <path d="M12 6v5" />
          <path d="M4 17h16" />
        </svg>
      );
    case "crane":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 21V4h6l2 4h8v5" />
          <path d="M4 10h6" />
          <path d="M20 13h-6" />
          <path d="M14 13v5h6" />
        </svg>
      );
    case "home":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V21h14V9.5" />
          <path d="M9 21v-7h6v7" />
        </svg>
      );
    case "wrench":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 7a5 5 0 0 1-7 4L7 17l-3-3 6-6a5 5 0 0 1 10-1Z" />
          <path d="M7 17l2 2" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2l1.2 4.2L17 7l-3.8.8L12 12l-1.2-4.2L7 7l3.8-.8L12 2Z" />
          <path d="M5 13l.8 2.7L8 16l-2.2.5L5 19l-.8-2.5L2 16l2.2-.3L5 13Z" />
        </svg>
      );
    default:
      return null;
  }
}

