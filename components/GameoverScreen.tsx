import React from 'react';
import MenuList from './MenuList';
import { t, useLanguage } from '../services/i18n';
import { levels } from '../levels';

/** The jump held when the last life went must not choose "try again": the menu waits this long. */
export const ARM_DELAY_MS = 1000;

interface GameoverScreenProps {
  /** The score of the game that just ended, and the level and LOOP it ended in (graphics review of 4 Dec 2026, B8). */
  score: number;
  /** The level she was in, 1-based. */
  level: number;
  loop: number;
  onRestart: () => void;
  /** Back to the title menu. */
  onTitle: () => void;
}

const GameoverScreen: React.FC<GameoverScreenProps> = ({ score, level, loop, onRestart, onTitle }) => {
  useLanguage();
  return (
    <div className="w-full h-full bg-linear-to-b/srgb from-[#1a0008] via-[#0d010a] to-black flex flex-col justify-center items-center">
      <h1
        className="text-9xl font-black text-red-500 mb-8 tracking-wider"
        style={{ textShadow: '0 0 35px rgba(239,68,68,0.75), 5px 5px 0px #ffffff' }}
      >
        GAME OVER
      </h1>
      <p className="text-5xl font-mono font-black text-white mb-3">{score.toString().padStart(8, '0')}</p>
      <p className="text-3xl font-extrabold text-yellow-300 mb-12 tracking-widest">
        {loop > 1
          ? t('gameover.levelLoop', { n: level, total: levels.length, loop })
          : t('gameover.level', { n: level, total: levels.length })}
      </p>
      <MenuList
        size="lg"
        width={560}
        items={[
          { id: 'retry', label: t('gameover.retry') },
          { id: 'title', label: t('gameover.title') },
        ]}
        onSelect={id => (id === 'retry' ? onRestart() : onTitle())}
        onBack={onTitle}
        armDelayMs={ARM_DELAY_MS}
      />
    </div>
  );
};

export default GameoverScreen;
