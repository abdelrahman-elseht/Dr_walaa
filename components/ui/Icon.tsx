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

const icons = {
  activity: Activity,
  award: Award,
  "calendar-clock": CalendarClock,
  chevron: ChevronDown,
  clock: Clock,
  graduation: GraduationCap,
  "heart-pulse": HeartPulse,
  info: Info,
  locate: LocateFixed,
  lungs: Stethoscope,
  map: MapPin,
  menu: Menu,
  phone: Phone,
  shield: ShieldCheck,
  star: Star,
  user: UserRound,
  users: UsersRound,
  x: X
};

export type IconName = keyof typeof icons;

export function Icon({ name, size = 22, className }: { name: IconName; size?: number; className?: string }) {
  const Component = icons[name] || Activity;
  return <Component aria-hidden="true" size={size} strokeWidth={2.1} className={className} />;
}
