import React from 'react';
import {
  CalendarCheck,
  BatteryCharging,
  Gauge,
  Cpu,
  Wrench,
  AlertTriangle,
  Receipt,
  Users,
} from 'lucide-react';

export type TabId =
  | 'jadual'
  | 'bateri'
  | 'meter'
  | 'obd'
  | 'aksesori'
  | 'masalah'
  | 'kos'
  | 'grup';

export interface ModuleConfig {
  id: TabId;
  number: string;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  // Gen-Z Pastel tokens dengan kontras teks tinggi (WCAG AA/AAA)
  cardBg: string;
  cardBorder: string;
  cardHover: string;
  iconBg: string;
  iconColor: string;
  badgeBg: string;
  badgeText: string;
}

export const MODULES_CONFIG: ModuleConfig[] = [
  {
    id: 'jadual',
    number: '01',
    label: 'Jadual Selenggara',
    subtitle: 'Rekod servis & jadual berkala',
    icon: CalendarCheck,
    cardBg: 'bg-[#EEF8FF]',
    cardBorder: 'border-sky-200/90',
    cardHover: 'hover:border-sky-400/80 hover:bg-[#E2F3FF]',
    iconBg: 'bg-sky-200/75',
    iconColor: 'text-sky-800',
    badgeBg: 'bg-sky-100',
    badgeText: 'text-sky-800',
  },
  {
    id: 'bateri',
    number: '02',
    label: 'Bateri',
    subtitle: 'YTZ10S, voltan & kotak fius',
    icon: BatteryCharging,
    cardBg: 'bg-[#ECFDF5]',
    cardBorder: 'border-emerald-200/90',
    cardHover: 'hover:border-emerald-400/80 hover:bg-[#DDFBE9]',
    iconBg: 'bg-emerald-200/75',
    iconColor: 'text-emerald-800',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-800',
  },
  {
    id: 'meter',
    number: '03',
    label: 'Panel Meter',
    subtitle: 'Paparan TFT & butang M / S',
    icon: Gauge,
    cardBg: 'bg-[#F3EEFF]',
    cardBorder: 'border-violet-200/90',
    cardHover: 'hover:border-violet-400/80 hover:bg-[#EAE1FF]',
    iconBg: 'bg-violet-200/80',
    iconColor: 'text-violet-800',
    badgeBg: 'bg-violet-100',
    badgeText: 'text-violet-800',
  },
  {
    id: 'obd',
    number: '04',
    label: 'Kod OBD',
    subtitle: 'ELM327, Bluetooth & kod ECU',
    icon: Cpu,
    cardBg: 'bg-[#FFF9E6]',
    cardBorder: 'border-amber-200/90',
    cardHover: 'hover:border-amber-400/80 hover:bg-[#FFF2CC]',
    iconBg: 'bg-amber-200/80',
    iconColor: 'text-amber-800',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-800',
  },
  {
    id: 'aksesori',
    number: '05',
    label: 'Aksesori',
    subtitle: 'Upgrade & pengira beban watt',
    icon: Wrench,
    cardBg: 'bg-[#FDF0FF]',
    cardBorder: 'border-fuchsia-200/90',
    cardHover: 'hover:border-fuchsia-400/80 hover:bg-[#FAE0FF]',
    iconBg: 'bg-fuchsia-200/75',
    iconColor: 'text-fuchsia-800',
    badgeBg: 'bg-fuchsia-100',
    badgeText: 'text-fuchsia-800',
  },
  {
    id: 'masalah',
    number: '06',
    label: 'Masalah Biasa',
    subtitle: 'Panduan selesaikan isu lazim',
    icon: AlertTriangle,
    cardBg: 'bg-[#FFF0F3]',
    cardBorder: 'border-rose-200/90',
    cardHover: 'hover:border-rose-400/80 hover:bg-[#FFE2E8]',
    iconBg: 'bg-rose-200/75',
    iconColor: 'text-rose-800',
    badgeBg: 'bg-rose-100',
    badgeText: 'text-rose-800',
  },
  {
    id: 'kos',
    number: '07',
    label: 'Kos Selenggara',
    subtitle: 'Kalkulator servis & DIY jimat',
    icon: Receipt,
    cardBg: 'bg-[#FFF4EB]',
    cardBorder: 'border-orange-200/90',
    cardHover: 'hover:border-orange-400/80 hover:bg-[#FFE8D6]',
    iconBg: 'bg-orange-200/75',
    iconColor: 'text-orange-800',
    badgeBg: 'bg-orange-100',
    badgeText: 'text-orange-800',
  },
  {
    id: 'grup',
    number: '08',
    label: 'Grup Husky',
    subtitle: 'Komuniti & senarai semak ride',
    icon: Users,
    cardBg: 'bg-[#ECFEFC]',
    cardBorder: 'border-teal-200/90',
    cardHover: 'hover:border-teal-400/80 hover:bg-[#D9FBF7]',
    iconBg: 'bg-teal-200/75',
    iconColor: 'text-teal-800',
    badgeBg: 'bg-teal-100',
    badgeText: 'text-teal-800',
  },
];
