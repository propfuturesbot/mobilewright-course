import React from 'react';
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { Corner, Enter, Panel } from '../kit';
import { theme } from '../theme';

/** The real phones running the test, next to the real terminal output. */
export const RunScene: React.FC<{
  corner: string;
  phones: { label: string; video: string }[];
  terminal: { text: string; tone?: 'ok' | 'bad' | 'plain' }[];
}> = ({ corner, phones, terminal }) => {
  const f = useCurrentFrame();
  const color = (tone?: string) => (tone === 'ok' ? theme.ok : tone === 'bad' ? theme.bad : theme.ink);
  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <Corner text={corner} />
      <div style={{ position: 'absolute', left: 64, top: 110, display: 'flex', gap: 36 }}>
        {phones.map((p, i) => (
          <Enter key={p.label} at={i * 4}>
            <div style={{ textAlign: 'center', fontFamily: theme.font }}>
              <div style={{ width: 400, height: 860, borderRadius: 52, background: '#0A0A0A', padding: 12, border: '2px solid #2C2C2C', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}>
                <OffthreadVideo src={staticFile(p.video)} muted style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 42 }} />
              </div>
              <div style={{ color: theme.muted, fontSize: 28, marginTop: 14, letterSpacing: 3 }}>{p.label}</div>
            </div>
          </Enter>
        ))}
      </div>
      <Panel title="Terminal" style={{ position: 'absolute', right: 64, top: 110, width: phones.length > 1 ? 900 : 1340, height: 860 }}>
        <div style={{ padding: 28, fontFamily: theme.mono, fontSize: 27, lineHeight: 1.6 }}>
          {terminal.map((l, i) => {
            const at = 10 + i * 14;
            return f >= at ? (
              <div key={i} style={{ color: color(l.tone), whiteSpace: 'pre-wrap' }}>
                {l.text}
              </div>
            ) : null;
          })}
        </div>
      </Panel>
    </AbsoluteFill>
  );
};
