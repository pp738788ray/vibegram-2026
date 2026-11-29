import React, { useEffect, useState } from 'react';
import { getAuraBorderConfig } from '../lib/auraBorders';
import type { AuraBorderId } from '../types';

interface UserAvatarProps {
  src?: string | null;
  alt: string;
  displayName?: string;
  borderId?: AuraBorderId | string | null;
  showBorder?: boolean;
  className?: string;
  children?: React.ReactNode;
}

function getInitialLetter(displayName?: string, alt?: string): string {
  const source = (displayName || alt || '').replace(/^@+/, '').trim();
  const match = source.match(/[A-Za-z0-9]/);
  return (match ? match[0] : 'V').toUpperCase();
}

/**
 * Strictly circular avatar with centered initial-letter fallback when no photo
 * is uploaded, plus an unclipped, transparent 3D gaming Aura Border overlay
 * (`inset-0 w-full h-full object-contain pointer-events-none z-20`).
 */
export const UserAvatar: React.FC<UserAvatarProps> = ({
  src,
  alt,
  displayName,
  borderId,
  showBorder = true,
  className = 'w-10 h-10',
  children,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [frameFailed, setFrameFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  useEffect(() => {
    setFrameFailed(false);
  }, [borderId]);

  const cleanSrc = typeof src === 'string' ? src.trim() : '';
  const config = getAuraBorderConfig(borderId);
  const hasActiveFrame = showBorder && config.id !== 'none';
  const initialLetter = getInitialLetter(displayName, alt);

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 overflow-visible ${className}`}
    >
      {/* Strictly circular inner avatar (photo or initial letter) */}
      {cleanSrc && !imgFailed ? (
        <img
          src={cleanSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`relative z-10 w-full h-full rounded-full object-cover bg-zinc-900 ${
            !hasActiveFrame ? 'ring-1 ring-white/15' : ''
          }`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`relative z-10 w-full h-full rounded-full bg-gradient-to-br from-[#231C30] via-[#14131D] to-[#0B0B10] flex items-center justify-center overflow-hidden select-none ${
            !hasActiveFrame ? 'ring-1 ring-white/15' : ''
          }`}
        >
          <svg
            viewBox="0 0 40 40"
            aria-hidden="true"
            className="w-full h-full select-none pointer-events-none"
          >
            <text
              x="50%"
              y="52%"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#F4F4F5"
              fontFamily="'Space Grotesk', system-ui, sans-serif"
              fontWeight="700"
              fontSize="18"
            >
              {initialLetter}
            </text>
          </svg>
        </div>
      )}

      {/* 3D Gaming Circular Aura Border Overlay (transparent PNG with SVG fallback) */}
      {hasActiveFrame &&
        (config.imageUrl && !frameFailed ? (
          <img
            src={config.imageUrl}
            alt=""
            aria-hidden="true"
            onError={() => setFrameFailed(true)}
            style={{ transform: `scale(${config.overlayScale})` }}
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-20"
          />
        ) : (
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            style={{
              transform: 'scale(1.26)',
              filter: `drop-shadow(0 0 6px ${config.accentHex})`,
            }}
            className="absolute inset-0 w-full h-full pointer-events-none select-none z-20"
          >
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke={config.accentHex}
              strokeWidth="4.5"
              strokeOpacity="0.95"
            />
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke={config.accentHex}
              strokeWidth="1.5"
              strokeDasharray="8 6"
              strokeOpacity="0.7"
            />
          </svg>
        ))}

      {/* Optional foreground overlay badges (e.g., camera edit button at z-30) */}
      {children}
    </div>
  );
};
