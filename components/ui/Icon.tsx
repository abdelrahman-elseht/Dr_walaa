import {
  Activity,
  Award,
  CalendarClock,
  ChevronDown,
  Clock,
  GraduationCap,
  HeartPulse,
  Info,
  LocateFixed,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  Stethoscope,
  UserRound,
  UsersRound,
  X
} from "lucide-react";
import type { SVGProps } from "react";

function FacebookIcon({ size = 22, className, ...props }: SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      height={size}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M14.45 8.15V6.8c0-.82.42-1.23 1.28-1.23h1.34V2.7c-.64-.1-1.42-.17-2.36-.17-2.62 0-4.42 1.6-4.42 4.48v1.14H7.45v3.18h2.84v8.14h3.42v-8.14h2.84l.45-3.18h-3.29Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon({ size = 22, className, ...props }: SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect
        height="15.5"
        rx="4.25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        width="15.5"
        x="4.25"
        y="4.25"
      />
      <circle cx="12" cy="12" r="3.35" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
      <circle cx="16.55" cy="7.45" fill="currentColor" r="1.05" />
    </svg>
  );
}

function WhatsAppIcon({ size = 22, className, ...props }: SVGProps<SVGSVGElement> & { size?: number | string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12 3.35a8.63 8.63 0 0 0-7.46 12.96l-.98 4.13 4.25-.98A8.63 8.63 0 1 0 12 3.35Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
      <path
        d="M9.23 8.1c-.23-.52-.45-.53-.68-.53h-.56c-.2 0-.52.08-.8.38-.3.3-1.07 1.05-1.07 2.55 0 1.5 1.1 2.95 1.25 3.16.15.2 2.18 3.52 5.4 4.72 2.7 1.02 3.23.67 3.82.6.6-.08 1.9-.78 2.16-1.52.27-.75.27-1.38.19-1.52-.08-.15-.3-.23-.6-.38l-2.1-1.02c-.3-.15-.52-.23-.75.22-.22.45-.86 1.03-1.05 1.25-.2.23-.39.25-.72.08-.34-.15-1.42-.52-2.7-1.67-1-.9-1.67-2.02-1.87-2.36-.2-.35-.02-.54.15-.7.15-.16.34-.4.5-.6.17-.2.23-.35.35-.58.11-.22.06-.42-.03-.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

const icons = {
  activity: Activity,
  award: Award,
  "calendar-clock": CalendarClock,
  chevron: ChevronDown,
  clock: Clock,
  facebook: FacebookIcon,
  graduation: GraduationCap,
  "heart-pulse": HeartPulse,
  info: Info,
  instagram: InstagramIcon,
  locate: LocateFixed,
  lungs: Stethoscope,
  map: MapPin,
  menu: Menu,
  message: WhatsAppIcon,
  phone: Phone,
  stethoscope: Stethoscope,
  shield: ShieldCheck,
  star: Star,
  user: UserRound,
  users: UsersRound,
  whatsapp: WhatsAppIcon,
  x: X
};

export type IconName = keyof typeof icons;

export function Icon({
  name,
  size = 22,
  className
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const Component = icons[name] || Activity;
  return <Component aria-hidden="true" size={size} strokeWidth={2.1} className={className} />;
}
