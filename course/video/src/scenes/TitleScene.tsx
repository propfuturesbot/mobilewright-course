import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Enter, useIn } from '../kit';
import { theme } from '../theme';

/** The opening preview: the lecture's picture on the right, its number and title on the left. */
export const TitleScene: React.FC<{ number: string; title: string; section: string; image: string }> = ({
  number,
  title,
  section,
  image,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const zoom = interpolate(f, [0, durationInFrames], [1.06, 1.0]);
  const line = useIn(10, 22);
  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: '70% 50%' }}>
        <Img src={staticFile(image)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      {/* Darken the left so the title always reads, whatever the picture. */}
      <AbsoluteFill
        style={{ background: 'linear-gradient(90deg, rgba(20,16,13,0.96) 0%, rgba(20,16,13,0.85) 34%, rgba(20,16,13,0) 62%)' }}
      />
      <div style={{ position: 'absolute', left: 120, top: 300, width: 760, fontFamily: theme.font }}>
        <Enter at={2}>
          <div style={{ fontSize: 30, letterSpacing: 6, textTransform: 'uppercase', color: theme.brand }}>
            Lecture {number}
          </div>
        </Enter>
        <Enter at={8}>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 1.02, color: theme.ink, marginTop: 18 }}>{title}</div>
        </Enter>
        <div style={{ height: 4, width: 220 * line, background: theme.accent, borderRadius: 2, margin: '34px 0 26px' }} />
        <Enter at={16}>
          <div style={{ fontSize: 34, color: theme.muted }}>{section}</div>
        </Enter>
        <Enter at={22}>
          <div style={{ fontSize: 26, color: theme.muted, marginTop: 70, letterSpacing: 2 }}>
            MOBILEWRIGHT · iOS + ANDROID
          </div>
        </Enter>
      </div>
    </AbsoluteFill>
  );
};
