import React from "react";

export interface KitIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
}

const SHARED = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** 1. Observe / Eye */
export function ObserveEyeIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M2.5 12.2C5.1 7.6 8.3 5.5 12 5.4c3.9-.1 7.1 2.1 9.5 6.8-2.4 4.5-5.6 6.6-9.5 6.5-3.8-.1-7-2.2-9.5-6.5Z" />
      <circle cx="12" cy="12" r="2.7" />
    </svg>
  );
}

/** 2. Reason / Spark */
export function ReasonSparkIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M12.2 2.8c.5 4.2 1.6 6.7 7.1 8.8-5.1 1.6-6.7 4-7.3 9.4-.8-5.2-2.2-7.6-7.4-9.1 5.1-1.9 6.7-4.3 7.6-9.1Z" />
    </svg>
  );
}

/** 3. Act / Hand-pointer */
export function ActPointerIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M9.5 12.5V5.2a1.6 1.6 0 0 1 3.2 0v5.1" />
      <path d="M12.7 10.2a1.5 1.5 0 0 1 3 .2v1.3" />
      <path d="M15.7 11.4a1.5 1.5 0 0 1 2.9.4v3.4c0 3.4-2.1 5.8-5.6 5.8-2.6 0-4.3-1.2-5.7-3.4l-2-3.1a1.5 1.5 0 0 1 2.3-1.9l1.9 1.6" />
    </svg>
  );
}

/** 4. Verify / Check */
export function VerifyCheckIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M4.2 12.8c2.2 2.4 3.7 4.2 5.1 5.9C12.7 14 16 9.8 20.1 5.6" />
    </svg>
  );
}

/** 5. Mail */
export function MailIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M3.2 6.3c5.8-.5 11.8-.4 17.6 0 .3 4 .3 7.8-.1 11.6-5.9.4-11.6.4-17.4 0-.4-3.9-.4-7.7-.1-11.6Z" />
      <path d="M3.6 7.1c3.1 2.9 5.9 5 8.4 6.1 2.6-1.1 5.4-3.2 8.4-6" />
    </svg>
  );
}

/** 6. Venue Pin */
export function VenuePinIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M12 20.8c-3.7-4-6.4-7.6-6.4-10.9A6.4 6.4 0 0 1 12 3.3a6.5 6.5 0 0 1 6.4 6.6c0 3.3-2.7 6.9-6.4 10.9Z" />
      <circle cx="12" cy="9.7" r="2.2" />
    </svg>
  );
}

/** 7. Rupee (₹) */
export function RupeeIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M6.5 4.8h11" />
      <path d="M6.5 9.4h11" />
      <path d="M8.5 4.8c3.6 0 5.5 1.8 5.5 4.5s-1.9 4.7-6.8 4.8l6.7 5.7" />
    </svg>
  );
}

/** 8. Users */
export function UsersIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <circle cx="9.2" cy="8.1" r="3.1" />
      <path d="M3.3 19.3c.6-3.3 2.8-5 5.9-5s5.3 1.7 5.9 5" />
      <path d="M16.2 6.2a2.7 2.7 0 0 1 0 5.2" />
      <path d="M17.3 14.7c2.1.5 3.4 2 3.8 4.6" />
    </svg>
  );
}

/** 9. Clock */
export function ClockIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M12.1 3.3c5 .1 8.8 3.9 8.7 8.9-.1 4.8-4 8.5-8.9 8.5-4.8-.1-8.6-3.9-8.5-8.8.1-4.8 3.8-8.7 8.7-8.6Z" />
      <path d="M12 7.2v5l3.5 2" />
    </svg>
  );
}

/** 10. Shield */
export function ShieldIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M12 2.9c2.7 1.3 5.2 2.1 7.6 2.5-.1 6.7-2.6 12-7.6 15.7-5-3.7-7.5-9-7.6-15.7 2.4-.4 4.9-1.2 7.6-2.5Z" />
      <path d="M9.1 12.1l2 2.1 4-4.1" />
    </svg>
  );
}

/** 11. Link */
export function LinkIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M10.2 13.8a4.2 4.2 0 0 1 0-5.9l2.4-2.4a4.2 4.2 0 0 1 5.9 5.9l-1.5 1.5" />
      <path d="M13.8 10.2a4.2 4.2 0 0 1 0 5.9l-2.4 2.4a4.2 4.2 0 0 1-5.9-5.9l1.5-1.5" />
    </svg>
  );
}

/** 12. Alert */
export function AlertIcon({ size = 18, className = "", ...props }: KitIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...SHARED} {...props}>
      <path d="M12 3.5c2.8 4.9 6.1 10.5 8.8 15.8-5.9.3-11.8.3-17.6 0 2.7-5.3 6-10.9 8.8-15.8Z" />
      <path d="M12 9.6v4.3" />
      <path d="M12 17.2h.01" />
    </svg>
  );
}

export const KIT_ICONS = [
  { name: "Observe", Component: ObserveEyeIcon },
  { name: "Reason", Component: ReasonSparkIcon },
  { name: "Act", Component: ActPointerIcon },
  { name: "Verify", Component: VerifyCheckIcon },
  { name: "Mail", Component: MailIcon },
  { name: "Venue Pin", Component: VenuePinIcon },
  { name: "Rupee", Component: RupeeIcon },
  { name: "Users", Component: UsersIcon },
  { name: "Clock", Component: ClockIcon },
  { name: "Shield", Component: ShieldIcon },
  { name: "Link", Component: LinkIcon },
  { name: "Alert", Component: AlertIcon },
] as const;
