import React from 'react';
import { t } from '../services/i18n';

interface State {
  failed: boolean;
}

/**
 * The last line of defence: an error React cannot recover from (a screen that throws while drawing, or the game loop,
 * which hands its errors to React, see GameScreen) shows this page instead of a frozen or black window. Everything
 * that matters is already in the save, so starting the page again is safe. F5 does nothing in a shipped game, hence
 * the button (it has the focus, so Enter works too).
 */
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo): void {
    console.error('The game has stopped:', error, info.componentStack);
  }

  render(): React.ReactNode {
    if (!this.state.failed) return this.props.children;
    return (
      <div
        role="alert"
        className="fixed inset-0 bg-[#0d010a] flex flex-col justify-center items-center text-center gap-8 p-10"
      >
        <h1 className="text-5xl font-black text-red-400 tracking-wider">{t('error.title')}</h1>
        <p className="max-w-3xl text-2xl font-bold text-white/90 leading-relaxed">{t('error.body')}</p>
        <button
          autoFocus
          onClick={() => window.location.reload()}
          className="rounded-xl border-2 border-yellow-300 bg-linear-to-r/srgb from-orange-500/90 via-pink-600/90 to-purple-600/90 px-10 py-4 text-3xl font-black tracking-[0.18em] text-white shadow-[0_0_28px_rgba(255,145,0,0.55)]"
        >
          {t('error.restart')}
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
