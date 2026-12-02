import React from 'react';
import {
  Apple,
  BookOpen,
  Car,
  Cake,
  CloudRain,
  Coffee,
  Crown,
  Droplets,
  Egg,
  Eye,
  Fish,
  Flower2,
  Gift,
  Hand,
  Home,
  Key,
  Lamp,
  Leaf,
  Moon,
  Music,
  PenTool,
  Rabbit,
  Bot,
  Star,
  Sun,
  TrainFront,
  Trees,
  Umbrella,
  Box,
  Sparkles,
} from 'lucide-react';

interface WordIllustrationProps {
  illustrationKey: string;
  label?: string;
  colorHex?: string;
  numberValue?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const WordIllustration: React.FC<WordIllustrationProps> = ({
  illustrationKey,
  label,
  colorHex,
  numberValue,
  size = 'md',
}) => {
  const dim =
    size === 'sm'
      ? 'w-12 h-12'
      : size === 'lg'
        ? 'w-24 h-24'
        : 'w-16 h-16';

  if (illustrationKey === 'color' && colorHex) {
    return (
      <div
        className={`${dim} rounded-xl border border-slate-200 shadow-xs flex items-center justify-center shrink-0`}
        style={{ backgroundColor: colorHex }}
        aria-label={label || 'Color swatch'}
      >
        <div className="w-4 h-4 rounded-full bg-white/30" />
      </div>
    );
  }

  if (illustrationKey === 'number' && typeof numberValue === 'number') {
    return (
      <div
        className={`${dim} rounded-xl bg-sky-50 border border-sky-200 flex flex-col items-center justify-center p-1.5 shrink-0`}
      >
        <span className="font-english text-2xl font-bold text-sky-700 leading-none tabular-nums">
          {numberValue}
        </span>
        <div className="flex flex-wrap justify-center gap-0.5 mt-1 max-w-[44px]">
          {Array.from({ length: numberValue }).map((_, idx) => (
            <span
              key={idx}
              className="w-1.5 h-1.5 rounded-full bg-amber-500"
            />
          ))}
        </div>
      </div>
    );
  }

  // Bespoke flat storybook SVGs for core childhood vocabulary
  const renderCustomSvg = () => {
    switch (illustrationKey) {
      case 'cat':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <polygon points="14,26 20,10 30,22" fill="#F59E0B" />
            <polygon points="50,26 44,10 34,22" fill="#F59E0B" />
            <circle cx="32" cy="36" r="18" fill="#FBBF24" />
            <circle cx="25" cy="33" r="2.5" fill="#1E293B" />
            <circle cx="39" cy="33" r="2.5" fill="#1E293B" />
            <polygon points="32,38 29,42 35,42" fill="#E11D48" />
            <path d="M27 45 Q32 48 37 45" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
            <line x1="12" y1="36" x2="20" y2="37" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="52" y1="36" x2="44" y2="37" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
      case 'dog':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <ellipse cx="14" cy="34" rx="7" ry="13" fill="#92400E" />
            <ellipse cx="50" cy="34" rx="7" ry="13" fill="#92400E" />
            <circle cx="32" cy="34" r="17" fill="#D97706" />
            <ellipse cx="32" cy="40" rx="10" ry="8" fill="#FEF3C7" />
            <circle cx="25" cy="30" r="2.5" fill="#1E293B" />
            <circle cx="39" cy="30" r="2.5" fill="#1E293B" />
            <ellipse cx="32" cy="37" rx="4" ry="3" fill="#1E293B" />
            <path d="M28 43 Q32 47 36 43" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'lion':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <circle cx="32" cy="32" r="24" fill="#B45309" />
            <circle cx="32" cy="32" r="16" fill="#FBBF24" />
            <circle cx="26" cy="29" r="2.3" fill="#1E293B" />
            <circle cx="38" cy="29" r="2.3" fill="#1E293B" />
            <polygon points="32,33 29,37 35,37" fill="#78350F" />
            <path d="M27 40 Q32 43 37 40" stroke="#78350F" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'elephant':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <ellipse cx="14" cy="32" rx="10" ry="14" fill="#94A3B8" />
            <ellipse cx="50" cy="32" rx="10" ry="14" fill="#94A3B8" />
            <circle cx="32" cy="32" r="16" fill="#CBD5E1" />
            <path d="M32 36 Q32 52 40 50" stroke="#CBD5E1" strokeWidth="7" fill="none" strokeLinecap="round" />
            <circle cx="26" cy="28" r="2.3" fill="#1E293B" />
            <circle cx="38" cy="28" r="2.3" fill="#1E293B" />
          </svg>
        );
      case 'duck':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <circle cx="32" cy="34" r="17" fill="#FACC15" />
            <ellipse cx="44" cy="36" rx="9" ry="5" fill="#EA580C" />
            <circle cx="28" cy="28" r="2.5" fill="#1E293B" />
          </svg>
        );
      case 'owl':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <ellipse cx="32" cy="36" rx="18" ry="20" fill="#92400E" />
            <circle cx="24" cy="30" r="7" fill="#FFFFFF" />
            <circle cx="40" cy="30" r="7" fill="#FFFFFF" />
            <circle cx="24" cy="30" r="3" fill="#1E293B" />
            <circle cx="40" cy="30" r="3" fill="#1E293B" />
            <polygon points="32,33 28,40 36,40" fill="#F59E0B" />
          </svg>
        );
      case 'apple':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <path d="M32 18 C20 14, 12 24, 14 38 C16 50, 26 54, 32 50 C38 54, 48 50, 50 38 C52 24, 44 14, 32 18 Z" fill="#E11D48" />
            <path d="M32 18 Q34 10 38 9" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
            <ellipse cx="40" cy="14" rx="6" ry="3.5" fill="#10B981" transform="rotate(-20 40 14)" />
          </svg>
        );
      case 'banana':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <path d="M16 42 C24 52, 46 48, 50 20 C44 34, 28 38, 16 42 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        );
      case 'orange':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <circle cx="32" cy="35" r="18" fill="#F97316" />
            <ellipse cx="37" cy="14" rx="6" ry="3.5" fill="#10B981" transform="rotate(-15 37 14)" />
          </svg>
        );
      case 'grapes':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <circle cx="24" cy="26" r="7" fill="#7C3AED" />
            <circle cx="40" cy="26" r="7" fill="#7C3AED" />
            <circle cx="32" cy="30" r="7" fill="#8B5CF6" />
            <circle cx="27" cy="40" r="7" fill="#7C3AED" />
            <circle cx="37" cy="40" r="7" fill="#8B5CF6" />
            <circle cx="32" cy="49" r="6" fill="#6D28D9" />
            <path d="M32 18 L32 10" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'hat':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <ellipse cx="32" cy="44" rx="24" ry="6" fill="#0284C7" />
            <path d="M18 42 L22 20 C24 16, 40 16, 42 20 L46 42 Z" fill="#0EA5E9" />
            <rect x="20" y="35" width="24" height="5" fill="#F59E0B" />
          </svg>
        );
      case 'ball':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <circle cx="32" cy="32" r="20" fill="#0EA5E9" />
            <path d="M14 24 Q32 32 50 24" stroke="#FFFFFF" strokeWidth="4" fill="none" />
            <path d="M14 40 Q32 32 50 40" stroke="#FACC15" strokeWidth="4" fill="none" />
          </svg>
        );
      case 'circle':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <circle cx="32" cy="32" r="20" fill="#0EA5E9" />
          </svg>
        );
      case 'square':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect x="14" y="14" width="36" height="36" rx="4" fill="#10B981" />
          </svg>
        );
      case 'triangle':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <polygon points="32,12 52,50 12,50" fill="#F59E0B" strokeLinejoin="round" />
          </svg>
        );
      case 'pig':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <circle cx="18" cy="20" r="6" fill="#F472B6" />
            <circle cx="46" cy="20" r="6" fill="#F472B6" />
            <circle cx="32" cy="34" r="18" fill="#F9A8D4" />
            <ellipse cx="32" cy="39" rx="8" ry="5.5" fill="#F472B6" />
            <circle cx="29" cy="39" r="1.5" fill="#831843" />
            <circle cx="35" cy="39" r="1.5" fill="#831843" />
            <circle cx="24" cy="29" r="2.3" fill="#1E293B" />
            <circle cx="40" cy="29" r="2.3" fill="#1E293B" />
          </svg>
        );
      case 'frog':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <circle cx="22" cy="22" r="7" fill="#22C55E" />
            <circle cx="42" cy="22" r="7" fill="#22C55E" />
            <ellipse cx="32" cy="37" rx="19" ry="14" fill="#4ADE80" />
            <circle cx="22" cy="22" r="3" fill="#1E293B" />
            <circle cx="42" cy="22" r="3" fill="#1E293B" />
            <path d="M23 39 Q32 45 41 39" stroke="#14532D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'bed':
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
            <rect x="10" y="34" width="44" height="12" rx="2" fill="#0284C7" />
            <rect x="10" y="22" width="6" height="28" rx="2" fill="#78350F" />
            <rect x="48" y="30" width="6" height="20" rx="2" fill="#78350F" />
            <rect x="17" y="28" width="12" height="6" rx="2" fill="#FFFFFF" />
          </svg>
        );
      default:
        return null;
    }
  };

  const customSvg = renderCustomSvg();
  if (customSvg) {
    return (
      <div
        className={`${dim} rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center shrink-0`}
        aria-label={label || illustrationKey}
      >
        {customSvg}
      </div>
    );
  }

  const iconMap: Record<string, { Icon: React.ComponentType<{ className?: string }>; color: string; bg: string }> = {
    book: { Icon: BookOpen, color: 'text-sky-600', bg: 'bg-sky-50 border-sky-200' },
    car: { Icon: Car, color: 'text-rose-600', bg: 'bg-rose-50 border-rose-200' },
    cake: { Icon: Cake, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
    egg: { Icon: Egg, color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
    eye: { Icon: Eye, color: 'text-sky-700', bg: 'bg-sky-50 border-sky-200' },
    fish: { Icon: Fish, color: 'text-cyan-600', bg: 'bg-cyan-50 border-cyan-200' },
    flower: { Icon: Flower2, color: 'text-rose-500', bg: 'bg-rose-50 border-rose-200' },
    gift: { Icon: Gift, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
    house: { Icon: Home, color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
    hand: { Icon: Hand, color: 'text-sky-600', bg: 'bg-sky-50 border-sky-200' },
    key: { Icon: Key, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
    king: { Icon: Crown, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
    queen: { Icon: Crown, color: 'text-rose-600', bg: 'bg-rose-50 border-rose-200' },
    leaf: { Icon: Leaf, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
    lamp: { Icon: Lamp, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
    moon: { Icon: Moon, color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-200' },
    milk: { Icon: Coffee, color: 'text-sky-700', bg: 'bg-sky-50 border-sky-200' },
    cup: { Icon: Coffee, color: 'text-rose-600', bg: 'bg-rose-50 border-rose-200' },
    pen: { Icon: PenTool, color: 'text-sky-600', bg: 'bg-sky-50 border-sky-200' },
    rabbit: { Icon: Rabbit, color: 'text-slate-700', bg: 'bg-slate-100 border-slate-200' },
    rain: { Icon: CloudRain, color: 'text-sky-600', bg: 'bg-sky-50 border-sky-200' },
    robot: { Icon: Bot, color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-200' },
    sun: { Icon: Sun, color: 'text-amber-500', bg: 'bg-amber-50 border-amber-200' },
    star: { Icon: Star, color: 'text-amber-500', bg: 'bg-amber-50 border-amber-200' },
    tree: { Icon: Trees, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
    train: { Icon: TrainFront, color: 'text-sky-600', bg: 'bg-sky-50 border-sky-200' },
    umbrella: { Icon: Umbrella, color: 'text-rose-600', bg: 'bg-rose-50 border-rose-200' },
    violin: { Icon: Music, color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
    water: { Icon: Droplets, color: 'text-sky-600', bg: 'bg-sky-50 border-sky-200' },
    box: { Icon: Box, color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
  };

  const entry = iconMap[illustrationKey];
  if (entry) {
    const { Icon, color, bg } = entry;
    const iconSize = size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-11 h-11' : 'w-8 h-8';
    return (
      <div
        className={`${dim} rounded-xl border ${bg} flex items-center justify-center shrink-0`}
        aria-label={label || illustrationKey}
      >
        <Icon className={`${iconSize} ${color}`} />
      </div>
    );
  }

  // Clean fallback with English letter/word monogram
  return (
    <div
      className={`${dim} rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0`}
      aria-label={label || illustrationKey}
    >
      {label ? (
        <span className="font-english text-xl font-bold text-slate-700">
          {label.charAt(0).toUpperCase()}
        </span>
      ) : (
        <Sparkles className="w-6 h-6 text-sky-600" />
      )}
    </div>
  );
};
