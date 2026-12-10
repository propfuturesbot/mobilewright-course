import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Highlight, themes } from 'prism-react-renderer';
import { Corner, Enter, Panel, useIn } from '../kit';
import { theme } from '../theme';

type Props = {
  corner: string;
  file: string;
  code: string;
  showLines: number;
  typeFrom: number;
  highlight?: [number, number];
  phone?: string;
  method?: { name: string; text: string };
  stage: 'say' | 'why' | 'method';
  warn?: boolean;
};

/**
 * The code editor. New lines type in while the narrator says what they do (stage "say");
 * during "why" and "method" they are already there and glow, so the eye stays on them.
 */
export const CodeScene: React.FC<Props> = ({ corner, file, code, showLines, typeFrom, highlight, phone, method, stage, warn }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const lines = code.split('\n').slice(0, showLines);
  const newText = lines.slice(typeFrom).join('\n');
  // Type the new lines over the first ~55% of the clip, so the narration can catch up and explain.
  const typed = stage === 'say' ? Math.floor(interpolate(f, [6, durationInFrames * 0.55], [0, newText.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })) : newText.length;
  const visible = [...lines.slice(0, typeFrom), ...newText.slice(0, typed).split('\n')].join('\n');
  const glow = useIn(stage === 'say' ? Math.round(durationInFrames * 0.55) : 4, 18);

  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <Corner text={corner} />
      <Panel
        title={warn ? `${file}  ·  don't do this` : file}
        style={{ position: 'absolute', left: 64, top: 110, width: phone ? 1300 : 1792, height: 860, ...(warn ? { borderColor: theme.bad, boxShadow: `0 0 0 3px ${theme.bad}55, 0 30px 80px rgba(0,0,0,0.45)` } : {}) }}
      >
        <Highlight theme={themes.oneDark} code={visible || ' '} language="tsx">
          {({ tokens, getLineProps, getTokenProps }) => (
            <pre style={{ margin: 0, padding: '26px 0', fontFamily: theme.mono, fontSize: 23, lineHeight: 1.65, background: 'transparent' }}>
              {tokens.map((line, i) => {
                const n = i + 1;
                const lit = highlight && n >= highlight[0] && n <= highlight[1];
                return (
                  <div
                    key={i}
                    {...getLineProps({ line })}
                    style={{
                      // Keep the theme's base colour: plain words (test, screen) use it.
                      color: '#ABB2BF',
                      display: 'flex',
                      padding: '0 26px',
                      background: lit ? `rgba(63,193,176,${0.16 * glow})` : 'transparent',
                      borderLeft: `5px solid ${lit ? `rgba(63,193,176,${glow})` : 'transparent'}`,
                      opacity: highlight && !lit ? 1 - 0.45 * glow : 1,
                    }}
                  >
                    <span style={{ width: 44, color: '#6E6259', textAlign: 'right', marginRight: 26, flexShrink: 0 }}>{n}</span>
                    <span style={{ whiteSpace: 'pre-wrap', minWidth: 0, flex: 1 }}>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                      {stage === 'say' && i === tokens.length - 1 && typed < newText.length ? (
                        <span style={{ background: theme.accent, opacity: Math.floor(f / 8) % 2 ? 1 : 0.2 }}>&nbsp;</span>
                      ) : null}
                    </span>
                  </div>
                );
              })}
            </pre>
          )}
        </Highlight>
      </Panel>

      {phone ? (
        <Enter at={4} style={{ position: 'absolute', right: 64, top: 110 }}>
          <div
            style={{
              width: 400,
              height: 860,
              borderRadius: 54,
              background: '#0A0A0A',
              padding: 14,
              boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
              border: '2px solid #2C2C2C',
            }}
          >
            <Img src={staticFile(phone)} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 42 }} />
          </div>
        </Enter>
      ) : null}

      {method && stage === 'method' ? (
        <Enter at={6} style={{ position: 'absolute', left: 120, bottom: 70, width: 1060 }}>
          <div
            style={{
              background: 'rgba(30,24,20,0.97)',
              border: `2px solid ${theme.accent}`,
              borderRadius: 16,
              padding: '24px 32px',
              fontFamily: theme.font,
              boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
            }}
          >
            <div style={{ fontFamily: theme.mono, fontSize: 36, color: theme.accent, fontWeight: 700 }}>{method.name}</div>
            <div style={{ fontSize: 31, color: theme.ink, marginTop: 10, lineHeight: 1.35 }}>{method.text}</div>
          </div>
        </Enter>
      ) : null}
    </AbsoluteFill>
  );
};
