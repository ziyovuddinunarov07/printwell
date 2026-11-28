import type { BoxTypeId } from '../types/printwell';

interface BoxDiagramProps {
  type: BoxTypeId;
  active: boolean;
}

export function BoxDiagram({ type, active }: BoxDiagramProps) {
  const strokePrimary = active ? '#F3E5AB' : '#9CA3AF';
  const strokeAccent = active ? '#D4AF37' : '#4B5563';
  const fillSoft = active ? 'rgba(212, 175, 55, 0.12)' : 'rgba(255, 255, 255, 0.03)';

  switch (type) {
    case 'magnetic_rigid':
      return (
        <svg viewBox="0 0 80 64" className="h-14 w-16" fill="none" aria-hidden="true">
          {/* Base rigid body */}
          <path d="M12 28L40 16L68 28V48L40 60L12 48V28Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M40 40V60" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M12 28L40 40L68 28" stroke={strokePrimary} strokeWidth="1.5" />
          {/* Hinged magnetic lid slightly lifted */}
          <path d="M10 22L40 8L70 22L40 35L10 22Z" fill={fillSoft} stroke={strokeAccent} strokeWidth="1.6" />
          {/* Magnetic closure flap */}
          <path d="M51 30.5L63 25.2V34.2L51 39.5V30.5Z" fill={active ? 'rgba(212,175,55,0.28)' : 'rgba(255,255,255,0.08)'} stroke={strokeAccent} strokeWidth="1.3" />
          <circle cx="57" cy="32.5" r="1.5" fill={strokePrimary} />
        </svg>
      );

    case 'tuck_end':
      return (
        <svg viewBox="0 0 80 64" className="h-14 w-16" fill="none" aria-hidden="true">
          {/* Tall retail carton */}
          <path d="M22 18L42 12L58 18V52L38 58L22 52V18Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M22 18L38 24L58 18" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M38 24V58" stroke={strokePrimary} strokeWidth="1.5" />
          {/* Open tuck-end top flap */}
          <path d="M22 18L30 7L49 4L42 12" stroke={strokeAccent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M42 12L58 18" stroke={strokeAccent} strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
      );

    case 'slide_drawer':
      return (
        <svg viewBox="0 0 80 64" className="h-14 w-16" fill="none" aria-hidden="true">
          {/* Outer sleeve */}
          <path d="M10 26L34 14L62 24L38 36L10 26Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M10 26V44L38 54V36" stroke={strokePrimary} strokeWidth="1.5" />
          {/* Sliding inner drawer emerging right */}
          <path d="M38 36L62 24V42L38 54" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M48 31L70 39L56 50L38 44" fill={active ? 'rgba(29,99,255,0.16)' : 'rgba(255,255,255,0.05)'} stroke={strokeAccent} strokeWidth="1.5" />
          <path d="M70 39V49L56 58V50" stroke={strokeAccent} strokeWidth="1.5" />
          {/* Satin pull ribbon loop */}
          <path d="M64 49C69 50 72 53 69 56C66 58 62 55 62 52" stroke={strokePrimary} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'ribbon_bag':
      return (
        <svg viewBox="0 0 80 64" className="h-14 w-16" fill="none" aria-hidden="true">
          {/* Architectural bag front & side gusset */}
          <path d="M18 22H52L60 26V56H26L18 52V22Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M52 22V56" stroke={strokePrimary} strokeWidth="1.4" />
          <path d="M52 22L60 26" stroke={strokePrimary} strokeWidth="1.4" />
          <path d="M56 24V56" stroke={strokeAccent} strokeWidth="1" strokeDasharray="2 2" />
          {/* Ribbon handles */}
          <path d="M28 22C28 11 42 11 42 22" stroke={strokeAccent} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M34 22C34 14 48 14 48 22" stroke={strokePrimary} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          {/* Gold grommets */}
          <circle cx="28" cy="25" r="1.4" fill={strokeAccent} />
          <circle cx="42" cy="25" r="1.4" fill={strokeAccent} />
        </svg>
      );
  }
}
