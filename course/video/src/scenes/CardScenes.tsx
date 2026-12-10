import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Highlight, themes } from 'prism-react-renderer';
import { Corner, Enter, Panel } from '../kit';
import { theme } from '../theme';
import type { Word } from '../types';

/** "Remember this": each point lands when the narrator reaches it. */
export const RememberScene: React.FC<{ corner: string; title: string; points: string[]; words: Word[] }> = ({ corner, title, points, words }) => {
  // Find where each point starts in the narration by its first word.
  const starts = points.map((p) => {
    const first = p.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, '');
    const w = words.find((x, i) => i > 2 && x.word.toLowerCase().replace(/[^a-z]/g, '') === first);
    return w ? Math.round(w.start * theme.fps) : 0;
  });
  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <Corner text={corner} />
      <div style={{ position: 'absolute', left: 140, top: 170, width: 1640, fontFamily: theme.font }}>
        <Enter>
          <div style={{ fontSize: 30, letterSpacing: 6, color: theme.brand, textTransform: 'uppercase' }}>{title}</div>
        </Enter>
        {points.map((p, i) => (
          <Enter key={i} at={starts[i] || 20 + i * 40}>
            <div style={{ display: 'flex', gap: 34, alignItems: 'baseline', marginTop: 46 }}>
              <div style={{ fontSize: 64, fontWeight: 800, color: theme.accent, width: 60 }}>{i + 1}</div>
              <div style={{ fontSize: 50, color: theme.ink, lineHeight: 1.25 }}>{p}</div>
            </div>
          </Enter>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const ExerciseScene: React.FC<{ corner: string; title: string; text: string; code?: string }> = ({ corner, title, text, code }) => (
  <AbsoluteFill style={{ background: theme.bg }}>
    <Corner text={corner} />
    <div style={{ position: 'absolute', left: 140, top: 160, width: 1640, fontFamily: theme.font }}>
      <Enter>
        <div style={{ fontSize: 30, letterSpacing: 6, color: theme.brand, textTransform: 'uppercase' }}>{title}</div>
      </Enter>
      <Enter at={8}>
        <div style={{ fontSize: 48, color: theme.ink, lineHeight: 1.35, marginTop: 30 }}>{text}</div>
      </Enter>
      {code ? (
        <Enter at={30}>
          <Panel title="your turn" style={{ marginTop: 50 }}>
            <Highlight theme={themes.oneDark} code={code} language="tsx">
              {({ tokens, getLineProps, getTokenProps }) => (
                <pre style={{ margin: 0, padding: 26, fontFamily: theme.mono, fontSize: 30, lineHeight: 1.55, background: 'transparent' }}>
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })} style={{ color: '#ABB2BF' }}>
                      {line.map((token, k) => (
                        <span key={k} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
          </Panel>
        </Enter>
      ) : null}
    </div>
  </AbsoluteFill>
);
