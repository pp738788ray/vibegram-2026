import React from 'react';
import { Check } from 'lucide-react';
import { AURA_BORDER_LIST, normalizeAuraBorderId } from '../lib/auraBorders';
import { UserAvatar } from './UserAvatar';
import type { AuraBorderId } from '../types';

interface AuraBorderSelectorProps {
  selectedBorder?: AuraBorderId | string | null;
  previewAvatarUrl?: string | null;
  previewName: string;
  onSelect: (borderId: AuraBorderId) => void;
  label?: string;
}

export const AuraBorderSelector: React.FC<AuraBorderSelectorProps> = ({
  selectedBorder,
  previewAvatarUrl,
  previewName,
  onSelect,
  label = 'Profile Aura Border',
}) => {
  const activeId = normalizeAuraBorderId(selectedBorder);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[11.5px] font-semibold text-zinc-300 tracking-wide">{label}</span>
        <span className="text-[10.5px] text-zinc-500">Swipe for 3D frames</span>
      </div>

      <div
        role="radiogroup"
        aria-label={label}
        className="flex items-stretch gap-3 overflow-x-auto no-scrollbar py-1.5 px-0.5 -mx-0.5"
      >
        {AURA_BORDER_LIST.map((border) => {
          const isSelected = activeId === border.id;

          return (
            <button
              key={border.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(border.id)}
              style={
                isSelected
                  ? {
                      borderColor: border.accentHex,
                      boxShadow: border.glowShadow,
                    }
                  : undefined
              }
              className={`relative shrink-0 w-[108px] rounded-[22px] px-2 pt-3 pb-2.5 flex flex-col items-center justify-between gap-2 transition-all active:scale-95 cursor-pointer border ${
                isSelected
                  ? 'bg-white/[0.09]'
                  : 'bg-white/[0.035] border-white/10 hover:bg-white/[0.07] hover:border-white/20'
              }`}
            >
              {/* Frame Visual Thumbnail Preview */}
              <div className="w-[70px] h-[70px] flex items-center justify-center overflow-visible">
                <UserAvatar
                  src={previewAvatarUrl}
                  alt={border.name}
                  displayName={previewName}
                  borderId={border.id}
                  className="w-13 h-13"
                />
              </div>

              {/* Frame Label & Active Badge */}
              <div className="w-full flex flex-col items-center gap-1">
                <span
                  className={`text-[11px] font-semibold leading-tight text-center line-clamp-2 ${
                    isSelected ? 'text-white' : 'text-zinc-300'
                  }`}
                >
                  {border.name}
                </span>

                {isSelected ? (
                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full vibe-gradient-bg text-[9.5px] font-bold text-white shadow-[0_4px_12px_-2px_rgba(255,46,147,0.65)] whitespace-nowrap">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                    Selected
                  </span>
                ) : (
                  <span className="h-[18px]" aria-hidden="true" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
