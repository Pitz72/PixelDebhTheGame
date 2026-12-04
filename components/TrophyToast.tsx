import React, { useEffect } from 'react';
import type { TrophyDef } from '../trophies';
import * as soundService from '../services/soundService';
import { trophyShown, useTrophyQueue } from '../services/trophyToasts';
import { trophyDescription, trophyName, tierLabel } from '../services/trophyText';
import { t, useLanguage } from '../services/i18n';
import TrophyIcon, { TIER_COLORS } from './TrophyIcon';

export const TOAST_MS = 4600;

/** "Trophy earned" banner at the bottom of the screen; the host shows one at a time. */
const TrophyToast: React.FC<{ trophy: TrophyDef }> = ({ trophy }) => {
  useLanguage();
  const c = TIER_COLORS[trophy.tier];
  return (
    <div
      className="absolute bottom-10 left-1/2 z-60 pointer-events-none flex items-center gap-5 rounded-2xl border-2 bg-[#0b0420]/95 px-7 py-4"
      style={{
        borderColor: c.main,
        boxShadow: `0 0 34px ${c.main}77`,
        animation: `trophy-toast ${TOAST_MS}ms ease-out forwards`,
        minWidth: 520,
      }}
      role="status"
    >
      <TrophyIcon tier={trophy.tier} size={72} />
      <div className="text-left">
        <p className="text-base font-black tracking-[0.3em]" style={{ color: c.text }}>
          {t('trophy.unlocked')} • {tierLabel(trophy.tier)}
        </p>
        <p className="text-3xl font-black tracking-wider text-white">{trophyName(trophy)}</p>
        <p className="text-base text-gray-300">{trophyDescription(trophy)}</p>
      </div>
    </div>
  );
};

/** Shows the queue of trophies earned (services/trophyToasts.ts): one banner at a time, with its jingle, then the next. */
export const TrophyToastHost: React.FC = () => {
  const queue = useTrophyQueue();
  const first = queue[0];
  useEffect(() => {
    if (!first) return;
    soundService.playSound('trophy');
    const id = window.setTimeout(trophyShown, TOAST_MS + 200);
    return () => window.clearTimeout(id);
  }, [first]);
  return first ? <TrophyToast key={first.id} trophy={first} /> : null;
};

export default TrophyToast;
