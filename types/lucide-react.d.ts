declare module "lucide-react" {
  import type { ComponentType, SVGProps } from "react";

  export type LucideProps = SVGProps<SVGSVGElement> & {
    size?: string | number;
    absoluteStrokeWidth?: boolean;
  };

  export type LucideIcon = ComponentType<LucideProps>;

  export const Activity: LucideIcon;
  export const Award: LucideIcon;
  export const CalendarClock: LucideIcon;
  export const ChevronDown: LucideIcon;
  export const Clock: LucideIcon;
  export const GraduationCap: LucideIcon;
  export const HeartPulse: LucideIcon;
  export const Info: LucideIcon;
  export const LocateFixed: LucideIcon;
  export const Lungs: LucideIcon;
  export const MapPin: LucideIcon;
  export const Menu: LucideIcon;
  export const Phone: LucideIcon;
  export const ShieldCheck: LucideIcon;
  export const Star: LucideIcon;
  export const Stethoscope: LucideIcon;
  export const UserRound: LucideIcon;
  export const UsersRound: LucideIcon;
  export const X: LucideIcon;
}
