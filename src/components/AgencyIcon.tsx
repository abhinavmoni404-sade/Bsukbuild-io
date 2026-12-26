import {
  Briefcase,
  Building2,
  Camera,
  Car,
  Dumbbell,
  Film,
  GraduationCap,
  HeartPulse,
  Megaphone,
  Palette,
  Plane,
  Rocket,
  Search,
  Share2,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Utensils,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Share2,
  Camera,
  Film,
  Megaphone,
  Search,
  Target,
  Users,
  TrendingUp,
  Palette,
  Utensils,
  HeartPulse,
  Building2,
  Sparkles,
  ShoppingBag,
  GraduationCap,
  Car,
  Plane,
  Dumbbell,
  Briefcase,
  Rocket,
  UserCheck,
};

export function AgencyIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] || Share2;
  return <Icon className={className} aria-hidden="true" />;
}
