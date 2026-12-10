import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { theme } from './theme';

/** 0..1 eased progress starting at `at` frames, lasting `dur` frames. */
export const useIn = (at = 0, dur = 14) => {
  const f = useCurrentFrame();
  return interpolate(f, [at, at + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
};

/** An entrance: slides up a little and sharpens, never just fades. */
export const Enter: React.FC<{ at?: number; dist?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  at = 0,
  dist = 40,
  children,
  style,
}) => {
  const p = useIn(at, 16);
  return (
    <div
      style={{
        ...style,
        opacity: Math.min(1, p * 3),
        transform: `translateY(${(1 - p) * dist}px)`,
        filter: `blur(${(1 - p) * 6}px)`,
      }}
    >
      {children}
    </div>
  );
};

/** A small spring pop for the one moment that matters. */
export const usePop = (at: number) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: { damping: 12, stiffness: 160 } });
};

export const Panel: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; title?: string }> = ({
  children,
  style,
  title,
}) => (
  <div
    style={{
      background: theme.panel,
      border: `1px solid ${theme.panelEdge}`,
      borderRadius: 18,
      boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
      overflow: 'hidden',
      ...style,
    }}
  >
    {title ? (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '14px 20px',
          borderBottom: `1px solid ${theme.panelEdge}`,
          fontFamily: theme.mono,
          fontSize: 22,
          color: theme.muted,
        }}
      >
        <span style={{ width: 13, height: 13, borderRadius: 7, background: '#E5534B' }} />
        <span style={{ width: 13, height: 13, borderRadius: 7, background: '#E0A030' }} />
        <span style={{ width: 13, height: 13, borderRadius: 7, background: '#4CC37E' }} />
        <span style={{ marginLeft: 12 }}>{title}</span>
      </div>
    ) : null}
    {children}
  </div>
);

/** The word being spoken right now, from the voice take's timings. */
export const useSpokenWordIndex = (words: { start: number; end: number }[]) => {
  const f = useCurrentFrame();
  const t = f / theme.fps;
  let i = -1;
  for (let k = 0; k < words.length; k++) if (words[k].start <= t) i = k;
  return i;
};

/** Small branded corner label so every frame says which lecture it is. */
export const Corner: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: 'absolute',
      left: 64,
      top: 40,
      fontFamily: theme.font,
      fontSize: 24,
      letterSpacing: 3,
      textTransform: 'uppercase',
      color: theme.muted,
    }}
  >
    <span style={{ color: theme.brand }}>●</span>&nbsp;&nbsp;{text}
  </div>
);
