'use client';

import {
  Atom,
  BookOpen,
  Calculator,
  Code2,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Laptop,
  MapPin,
  MessageSquare,
  PenTool,
  Scale,
  ShieldCheck,
  Sigma,
  Sparkles,
  Sprout,
  Terminal,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import type { AccentTone } from '@/lib/types';

const ICON_MAP = {
  Atom,
  BookOpen,
  Calculator,
  Code2,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Laptop,
  MapPin,
  MessageSquare,
  PenTool,
  Scale,
  ShieldCheck,
  Sigma,
  Sparkles,
  Sprout,
  Terminal,
  TrendingUp,
  Wrench,
} as const;

export function DomainIconTile({
  iconName,
  tone,
  size = 'md',
}: {
  iconName: string;
  tone: AccentTone;
  size?: 'sm' | 'md';
}) {
  const Icon = ICON_MAP[iconName as keyof typeof ICON_MAP] ?? BookOpen;
  const toneClass =
    tone === 'green' ? 'tile-green' : tone === 'blue' ? 'tile-blue' : 'tile-sand';
  const dim = size === 'sm' ? 'h-9 w-9 rounded-[10px]' : 'h-11 w-11 rounded-[12px]';
  const iconDim = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  return (
    <div className={`${dim} ${toneClass} inline-flex shrink-0 items-center justify-center`}>
      <Icon className={iconDim} strokeWidth={1.75} aria-hidden="true" />
    </div>
  );
}
