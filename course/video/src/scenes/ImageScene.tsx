import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Enter } from '../kit';
import { theme } from '../theme';

/** A full-frame picture with a slow camera move, and an optional caption card. */
export const ImageScene: React.FC<{ image: string; caption?: string; kenBurns?: 'in' | 'out' }> = ({
  image,
  caption,
  kenBurns = 'in',
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const [a, b] = kenBurns === 'in' ? [1.0, 1.08] : [1.08, 1.0];
  const s = interpolate(f, [0, durationInFrames], [a, b]);
  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Img src={staticFile(image)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      {caption ? (
        <div style={{ position: 'absolute', left: 64, bottom: 70 }}>
          <Enter at={8}>
            <div
              style={{
                fontFamily: theme.font,
                fontSize: 46,
                fontWeight: 700,
                color: theme.ink,
                background: 'rgba(20,16,13,0.82)',
                borderLeft: `6px solid ${theme.accent}`,
                padding: '18px 30px',
                borderRadius: 10,
              }}
            >
              {caption}
            </div>
          </Enter>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
