import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Highlight, themes } from 'prism-react-renderer';

/**
 * The coding half of a lecture: a VS Code window on the left with the code typing in while the
 * narrator explains it, and the phones always visible on the right.
 *
 * Rules this component enforces (owner's rules, 2026-12-09):
 * - Code is never cropped: the font size is fitted to the longest line and the tallest step.
 *   No camera push-in; focus is shown by highlighting and dimming instead.
 * - Important code is marked: `marks` draw an animated box around the exact text, with a note.
 * - The app is always beside the IDE: stills between runs, real recordings during a run.
 * - Remember and outro cards close the lecture.
 */

const FPS = 30;
const VS = {
  bg: '#1E1E1E',
  side: '#252526',
  bar: '#333333',
  tab: '#2D2D2D',
  edge: '#3C3C3C',
  text: '#CCCCCC',
  dim: '#858585',
  status: '#007ACC',
  font: '"JetBrains Mono", "SF Mono", Menlo, monospace',
  ui: 'Inter, -apple-system, "Segoe UI", sans-serif',
  accent: '#3FC1B0',
  mark: '#FFC857',
  ok: '#4CC37E',
  bad: '#F14C4C',
};
const CHAR = 0.602; // monospace advance width, in em
const MAX_FONT = 30;
const MIN_FONT = 22;

// Layout (1920x1080)
const IDE_X = 30;
const IDE_Y = 30;
const IDE_W_PHONES = 1340;
const IDE_W_FULL = 1860;
let IDE_W = IDE_W_PHONES;
const IDE_H = 1020;
const ACT_W = 52; // activity bar
const EXPL_W = 170; // explorer
const GUTTER = 64;
const TITLE_H = 40;
const TAB_H = 44;
const STATUS_H = 30;
const TERM_H = 330;
const PANEL_X = IDE_X + IDE_W_PHONES + 20; // phone panel
const PANEL_W = 1920 - PANEL_X - 20;

export type Mark = { line: number; text: string; note?: string; nth?: number };
export type PhoneShot = { label: string; src?: string; video?: string };

export type WalkStep = {
  id: string;
  audio: string;
  duration: number;
  kind: 'type' | 'explain' | 'method' | 'run' | 'edit' | 'remember' | 'outro';
  showLines?: number; // lines of the file visible after this step
  typeFrom?: number; // 0-based line where typing starts (kind: type)
  focus?: [number, number]; // 1-based lines to light up
  marks?: Mark[];
  method?: { signature: string; text: string };
  code?: string; // replaces the file from this step on (kind: edit, or a run of edited code)
  phones?: PhoneShot[]; // what the phones show during this step
  run?: { command?: string; terminal: { text: string; tone?: 'ok' | 'bad' | 'plain' }[] };
  points?: string[]; // remember
  heading?: string; // remember / outro
  next?: string; // outro: the next lecture's title
};

export type Walk = {
  title: string;
  file: string;
  code: string;
  language?: string; // prism language: tsx (default), yaml, json, bash, markdown
  tree?: string[]; // explorer lines; default is the course repo with the file under tests/
  music?: string;
  musicVolume?: number;
  phones: PhoneShot[]; // default stills
  steps: WalkStep[];
};

export const GAP = 0.35;
export const stepFrames = (s: WalkStep) => Math.ceil((s.duration + GAP) * FPS);
export const walkFrames = (w: Walk) => w.steps.reduce((n, s) => n + stepFrames(s), 0) + FPS;

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Font size that fits every version of the file in the editor, with the terminal open if any run exists. */
export const hasPhones = (w: Walk) => (w.phones?.length ?? 0) > 0 || w.steps.some((s) => (s.phones?.length ?? 0) > 0);
export const fitFont = (w: Walk) => {
  IDE_W = hasPhones(w) ? IDE_W_PHONES : IDE_W_FULL;
  const versions = [w.code, ...w.steps.map((s) => s.code).filter(Boolean)] as string[];
  const longest = Math.max(...versions.flatMap((c) => c.split('\n').map((l) => l.length)));

  const codeW = IDE_W - ACT_W - EXPL_W - GUTTER - 40;
  const byWidth = codeW / (longest * CHAR);
  // Height never shrinks the font: long files scroll, like a real editor (owner: readable, never cropped).
  const size = Math.floor(Math.min(MAX_FONT, byWidth));
  if (size < MIN_FONT) {
    throw new Error(`Code too wide/tall for a readable font (${size}px). Wrap lines to <= ${Math.floor(codeW / (MIN_FONT * CHAR))} chars.`);
  }
  return size;
};

/** How many code lines fit in the editor at this font, with or without the terminal open. */
export const capacity = (font: number, running: boolean) =>
  Math.floor((IDE_H - TITLE_H - TAB_H - STATUS_H - 24 - (running ? TERM_H + 20 : 0)) / Math.round(font * 1.5));

const CodeLines: React.FC<{
  code: string;
  typed: number;
  focus?: [number, number];
  glow: number;
  cursor: boolean;
  font: number;
  language?: string;
}> = ({ code, typed, focus, glow, cursor, font, language }) => {
  const f = useCurrentFrame();
  const line = Math.round(font * 1.5);
  const visible = code.slice(0, typed);
  return (
    <Highlight theme={themes.vsDark} code={visible.length ? visible : ' '} language={(language ?? 'tsx') as any}>
      {({ tokens, getTokenProps }) => (
        <div style={{ fontFamily: VS.font, fontSize: font, lineHeight: `${line}px`, fontVariantLigatures: 'none', fontFeatureSettings: '"liga" 0, "calt" 0' }}>
          {tokens.map((ln, i) => {
            const n = i + 1;
            const lit = focus && n >= focus[0] && n <= focus[1];
            const dimmed = focus && !lit;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  height: line,
                  background: lit ? `rgba(63,193,176,${0.14 * glow})` : 'transparent',
                  boxShadow: lit ? `inset 4px 0 0 rgba(63,193,176,${glow})` : 'none',
                  opacity: dimmed ? 1 - 0.55 * glow : 1,
                }}
              >
                <span style={{ width: GUTTER, textAlign: 'right', paddingRight: 22, color: lit ? '#C6C6C6' : '#6E7681', flexShrink: 0 }}>{n}</span>
                <span style={{ whiteSpace: 'pre', color: '#D4D4D4' }}>
                  {ln.map((t, k) => (
                    <span key={k} {...getTokenProps({ token: t })} />
                  ))}
                  {cursor && i === tokens.length - 1 ? (
                    <span style={{ display: 'inline-block', width: 3, height: line - 10, background: '#AEAFAD', marginLeft: 1, verticalAlign: 'middle', opacity: Math.floor(f / 15) % 2 ? 1 : 0 }} />
                  ) : null}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </Highlight>
  );
};

/** Animated box around an exact piece of code, with an optional note that drops in under it. */
const Marks: React.FC<{ code: string; marks: Mark[]; font: number; durationInFrames: number; shown: number; bottom: number }> = ({ code, marks, font, durationInFrames, shown, bottom }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lines = code.split('\n');
  const line = Math.round(font * 1.5);
  const cw = font * CHAR;
  // Marks come in one after another across the first 60% of the step.
  const span = Math.max(1, marks.length);
  return (
    <>
      {marks.map((m, i) => {
        const src = lines[m.line - 1] ?? '';
        let col = -1;
        let from = 0;
        for (let k = 0; k <= (m.nth ?? 0); k++) {
          col = src.indexOf(m.text, from);
          from = col + 1;
        }
        if (col < 0) return null;
        const at = 8 + (i * durationInFrames * 0.6) / span;
        const p = spring({ frame: f - at, fps, config: { damping: 18, mass: 0.6 } });
        const x = GUTTER + col * cw - 6;
        const y = (m.line - 1) * line + 20 - 2;
        const w = m.text.length * cw + 12;
        return (
          <React.Fragment key={i}>
            <div
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: w * Math.min(1, p),
                height: line + 4,
                border: `3px solid ${VS.mark}`,
                borderRadius: 8,
                background: 'rgba(255,200,87,0.10)',
                boxShadow: `0 0 ${18 * p}px rgba(255,200,87,0.45)`,
                opacity: Math.min(1, p * 1.5),
              }}
            />
            {m.note ? (() => {
              // Notes sit in the free space under the code, joined to their mark by a line: never over code.
              const noted = marks.filter((x) => x.note).length;
              const k = marks.slice(0, i).filter((x) => x.note).length;
              const ny = Math.min(shown * line + 20 + 40 + k * 74, bottom - (noted - k) * 74);
              const nx = Math.max(GUTTER, Math.min(x, 820));
              const op = interpolate(f, [at + 8, at + 16], [0, 1], clamp);
              return (
                <>
                  <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: op }} width={1} height={1}>
                    <path d={`M ${x + w / 2} ${y + line + 4} L ${x + w / 2} ${ny + 26} L ${nx} ${ny + 26}`} stroke={VS.mark} strokeWidth={2.5} fill="none" strokeDasharray="6 5" />
                  </svg>
                  <div
                    style={{
                      position: 'absolute', left: nx, top: ny, whiteSpace: 'nowrap',
                      background: VS.mark, color: '#1B1B1B', fontFamily: VS.ui, fontWeight: 700, fontSize: 26,
                      padding: '8px 18px', borderRadius: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', opacity: op,
                      transform: `translateY(${interpolate(f, [at + 8, at + 20], [10, 0], { ...clamp, easing: ease })}px)`, zIndex: 5,
                    }}
                  >
                    {m.note}
                  </div>
                </>
              );
            })() : null}
          </React.Fragment>
        );
      })}
    </>
  );
};

const Phone: React.FC<{ shot: PhoneShot; w: number; pulse?: number }> = ({ shot, w, pulse = 0 }) => (
  <div style={{ textAlign: 'center' }}>
    <div
      style={{
        width: w,
        height: w * 2.17,
        borderRadius: w * 0.13,
        background: '#0A0A0A',
        padding: w * 0.03,
        border: `2px solid ${pulse ? `rgba(63,193,176,${0.4 + 0.6 * pulse})` : '#2C2C2C'}`,
        boxShadow: `0 24px 60px rgba(0,0,0,0.55), 0 0 ${40 * pulse}px rgba(63,193,176,${0.5 * pulse})`,
      }}
    >
      {shot.video ? (
        <OffthreadVideo src={staticFile(shot.video)} muted style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: w * 0.1 }} />
      ) : shot.src ? (
        <Img src={staticFile(shot.src)} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: w * 0.1 }} />
      ) : null}
    </div>
    <div style={{ fontFamily: VS.ui, color: '#9DA5B4', fontSize: 24, letterSpacing: 3, marginTop: 14, fontWeight: 600 }}>{shot.label}</div>
  </div>
);

const Phones: React.FC<{ shots: PhoneShot[]; running: boolean }> = ({ shots, running }) => {
  const f = useCurrentFrame();
  const n = shots.length;
  const w = n === 1 ? 380 : Math.min(240, (PANEL_W - 24) / 2);
  const pulse = running ? 0.5 + 0.5 * Math.sin(f / 8) : 0;
  return (
    <div style={{ position: 'absolute', left: PANEL_X, top: 0, width: PANEL_W, height: 1080, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
      {shots.map((s) => (
        <Phone key={s.label} shot={s} w={w} pulse={pulse} />
      ))}
    </div>
  );
};

const isDevice = (s: PhoneShot) => /^(iPHONE|ANDROID)$/i.test(s.label);

/** Anything that is not a phone (the HTML report, the Inspector): a large browser window over the editor. */
const Window: React.FC<{ shot: PhoneShot; wide: boolean }> = ({ shot, wide }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: ease });
  const W = wide ? 1860 : PANEL_X - IDE_X - 20;
  return (
    <div style={{ position: 'absolute', left: IDE_X, top: IDE_Y, width: W, height: IDE_H, borderRadius: 12, overflow: 'hidden', background: '#FFFFFF',
      border: `1px solid ${VS.edge}`, boxShadow: '0 30px 90px rgba(0,0,0,0.7)', opacity: s, transform: `scale(${0.97 + 0.03 * s})`, zIndex: 20 }}>
      <div style={{ height: 44, background: '#E8E8EA', display: 'flex', alignItems: 'center', gap: 9, paddingLeft: 16, fontFamily: VS.ui, fontSize: 18, color: '#555' }}>
        <span style={{ width: 13, height: 13, borderRadius: 7, background: '#FF5F57' }} />
        <span style={{ width: 13, height: 13, borderRadius: 7, background: '#FEBC2E' }} />
        <span style={{ width: 13, height: 13, borderRadius: 7, background: '#28C840' }} />
        <span style={{ marginLeft: 20, background: '#FFFFFF', borderRadius: 8, padding: '5px 16px', minWidth: 420 }}>{shot.label}</span>
      </div>
      <div style={{ position: 'absolute', top: 44, left: 0, right: 0, bottom: 0, background: '#FFFFFF' }}>
        {shot.video ? (
          <OffthreadVideo src={staticFile(shot.video)} muted style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        ) : shot.src ? (
          <Img src={staticFile(shot.src)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        ) : null}
      </div>
    </div>
  );
};

const Remember: React.FC<{ step: WalkStep; durationInFrames: number }> = ({ step, durationInFrames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pts = step.points ?? [];
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 30% 20%, #1D2B36 0%, #111418 70%)', padding: '0 160px', fontFamily: VS.ui, justifyContent: 'center' }}>
      <div style={{ color: VS.accent, fontSize: 30, letterSpacing: 6, fontWeight: 700, opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>REMEMBER</div>
      <div style={{ color: '#FFFFFF', fontSize: 62, fontWeight: 800, marginTop: 14, marginBottom: 50, opacity: interpolate(f, [4, 16], [0, 1], clamp) }}>{step.heading ?? 'What to take away'}</div>
      {pts.map((p, i) => {
        const at = 20 + (i * (durationInFrames - 60)) / Math.max(1, pts.length);
        const s = spring({ frame: f - at, fps, config: { damping: 16 } });
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 30, marginBottom: 34, opacity: s, transform: `translateX(${(1 - s) * -40}px)` }}>
            <div style={{ width: 64, height: 64, borderRadius: 32, background: VS.accent, color: '#0E1A1F', fontSize: 34, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</div>
            <div style={{ color: '#E8EEF2', fontSize: 44, lineHeight: 1.3 }}>{p}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Outro: React.FC<{ step: WalkStep }> = ({ step }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 6, fps, config: { damping: 18 } });
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 40%, #1D2B36 0%, #0D1013 75%)', alignItems: 'center', justifyContent: 'center', fontFamily: VS.ui, textAlign: 'center' }}>
      {step.next ? (
        <>
          <div style={{ color: VS.accent, fontSize: 30, letterSpacing: 6, fontWeight: 700, opacity: s }}>UP NEXT</div>
          <div style={{ color: '#FFFFFF', fontSize: 72, fontWeight: 800, marginTop: 20, maxWidth: 1500, opacity: s, transform: `scale(${0.94 + 0.06 * s})` }}>{step.next}</div>
        </>
      ) : null}
      <div style={{ color: '#9DA5B4', fontSize: 40, marginTop: 70, opacity: interpolate(f, [40, 60], [0, 1], clamp) }}>{step.heading ?? "Thanks for watching. I'll see you in the next one."}</div>
    </AbsoluteFill>
  );
};

const StepView: React.FC<{ walk: Walk; step: WalkStep; prevShown: number; code: string; font: number; phones: PhoneShot[]; scrollFrom: number; scrollTo: number }> = ({
  walk,
  step,
  prevShown,
  code,
  font,
  phones,
  scrollFrom,
  scrollTo,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  if (step.kind === 'remember') return <Remember step={step} durationInFrames={durationInFrames} />;
  if (step.kind === 'outro') return <Outro step={step} />;

  const lines = code.split('\n');
  const shownLines = step.showLines ?? lines.length;
  const upto = (n: number) => lines.slice(0, n).join('\n').length;

  // Typing: the new lines type in over the first 55% of a "type" step.
  const startLine = step.typeFrom ?? prevShown;
  const start = step.kind === 'type' ? upto(startLine) + (startLine ? 1 : 0) : upto(shownLines);
  const end = upto(shownLines);
  const typed = step.kind === 'type' ? Math.round(interpolate(f, [8, durationInFrames * 0.55], [start, end], clamp)) : end;
  const typing = step.kind === 'type' && typed < end;

  const explaining = step.kind === 'explain' || step.kind === 'method' || step.kind === 'edit';
  const focus = explaining ? step.focus : undefined;
  const glow = interpolate(f, [4, 18], [0, 1], clamp);
  const running = step.kind === 'run';
  const termUp = running ? interpolate(f, [0, 16], [0, 1], { ...clamp, easing: ease }) : 0;
  const line = Math.round(font * 1.5);
  const showMarks = step.marks && step.marks.length && (step.kind !== 'type' || !typing);

  return (
    <AbsoluteFill style={{ background: '#111' }}>
      {/* VS Code window */}
      <div style={{ position: 'absolute', left: IDE_X, top: IDE_Y, width: IDE_W, height: IDE_H, background: VS.bg, borderRadius: 12, overflow: 'hidden', border: `1px solid ${VS.edge}`, boxShadow: '0 30px 90px rgba(0,0,0,0.6)' }}>
        <div style={{ height: TITLE_H, background: VS.bar, display: 'flex', alignItems: 'center', gap: 9, paddingLeft: 16, fontFamily: VS.ui, fontSize: 18, color: VS.dim }}>
          <span style={{ width: 13, height: 13, borderRadius: 7, background: '#FF5F57' }} />
          <span style={{ width: 13, height: 13, borderRadius: 7, background: '#FEBC2E' }} />
          <span style={{ width: 13, height: 13, borderRadius: 7, background: '#28C840' }} />
          <span style={{ flex: 1, textAlign: 'center', marginRight: 60 }}>{walk.file} — mobilewright-course</span>
        </div>
        <div style={{ display: 'flex', height: IDE_H - TITLE_H - STATUS_H }}>
          <div style={{ width: ACT_W, background: VS.bar }} />
          <div style={{ width: EXPL_W, background: VS.side, fontFamily: VS.ui, fontSize: 17, color: VS.text, paddingTop: 12, flexShrink: 0 }}>
            <div style={{ padding: '6px 14px', color: VS.dim, fontSize: 13, letterSpacing: 1 }}>EXPLORER</div>
            {(walk.tree ?? ['▾ MOBILEWRIGHT-COURSE', '  ▸ apps', '  ▸ src', '  ▾ tests', `      ${walk.file}`, '  mobilewright.config.ts', '  package.json']).map((t, i) => (
              <div key={i} style={{ padding: '4px 14px', whiteSpace: 'pre', overflow: 'hidden', textOverflow: 'ellipsis', background: t.includes(walk.file) ? '#37373D' : 'transparent', color: t.includes(walk.file) ? '#FFFFFF' : VS.text }}>
                {t}
              </div>
            ))}
          </div>
          <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
            <div style={{ height: TAB_H, background: VS.tab, display: 'flex', alignItems: 'flex-end' }}>
              <div style={{ background: VS.bg, padding: '10px 22px', fontFamily: VS.ui, fontSize: 18, color: '#FFFFFF', borderTop: `2px solid ${VS.status}` }}>
                <span style={{ color: '#3178C6', fontWeight: 700 }}>TS</span>&nbsp;&nbsp;{walk.file}
                {step.kind === 'edit' ? <span style={{ marginLeft: 12, color: VS.dim }}>●</span> : null}
              </div>
            </div>
            <div style={{ position: 'absolute', top: TAB_H, left: 0, right: 0, bottom: 0, overflow: 'hidden' }}>
              <div style={{ position: 'relative', paddingTop: 20, transform: `translateY(${-(() => { const v = interpolate(f, [0, 14], [scrollFrom, scrollTo], { ...clamp, easing: ease }); return v * line + Math.min(v, 1) * 12; })()}px)` }}>
                <CodeLines code={code} typed={typed} focus={focus} glow={glow} cursor={typing || step.kind === 'type'} font={font} language={walk.language} />
                {showMarks ? (
                  <div style={{ position: 'absolute', left: 0, top: 0 }}>
                    <Marks code={code} marks={step.marks!} font={font} durationInFrames={durationInFrames} shown={shownLines} bottom={(scrollTo + capacity(font, running)) * line} />
                  </div>
                ) : null}
              </div>
              {step.kind === 'method' && step.method ? (
                <div
                  style={{
                    position: 'absolute',
                    left: GUTTER + 20,
                    top: Math.min(IDE_H - 420, 20 + ((step.focus ? step.focus[1] : 1) - scrollTo) * line + 18),
                    width: 860,
                    background: '#252526',
                    border: '1px solid #454545',
                    borderRadius: 8,
                    boxShadow: '0 16px 50px rgba(0,0,0,0.7)',
                    opacity: interpolate(f, [10, 20], [0, 1], clamp),
                    transform: `translateY(${interpolate(f, [10, 22], [12, 0], { ...clamp, easing: ease })}px)`,
                    zIndex: 6,
                  }}
                >
                  <div style={{ padding: '14px 18px', fontFamily: VS.font, fontSize: 24, color: '#DCDCAA', borderBottom: '1px solid #454545', whiteSpace: 'pre-wrap' }}>{step.method.signature}</div>
                  <div style={{ padding: '14px 18px', fontFamily: VS.ui, fontSize: 26, lineHeight: 1.4, color: VS.text }}>{step.method.text}</div>
                </div>
              ) : null}
            </div>
            {running && step.run ? (
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: TERM_H * termUp, background: '#181818', borderTop: `1px solid ${VS.edge}`, overflow: 'hidden', zIndex: 7 }}>
                <div style={{ display: 'flex', gap: 26, padding: '10px 20px', fontFamily: VS.ui, fontSize: 15, color: VS.dim, letterSpacing: 1 }}>
                  <span>PROBLEMS</span>
                  <span>OUTPUT</span>
                  <span style={{ color: '#E7E7E7', borderBottom: '1px solid #E7E7E7' }}>TERMINAL</span>
                </div>
                <div style={{ padding: '6px 20px', fontFamily: VS.font, fontSize: 22, lineHeight: '34px' }}>
                  {step.run.terminal.map((l, i) => {
                    const at = 18 + i * Math.max(10, Math.floor((durationInFrames * 0.75) / step.run!.terminal.length));
                    if (f < at) return null;
                    const color = l.tone === 'ok' ? VS.ok : l.tone === 'bad' ? VS.bad : '#E7E7E7';
                    const text = i === 0 ? l.text.slice(0, Math.round(interpolate(f, [at, at + 22], [0, l.text.length], clamp))) : l.text;
                    return (
                      <div key={i} style={{ color, whiteSpace: 'pre' }}>
                        {text}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <div style={{ height: STATUS_H, background: VS.status, fontFamily: VS.ui, fontSize: 16, color: '#FFF', display: 'flex', alignItems: 'center', gap: 24, paddingLeft: 16 }}>
          <span>main</span>
          <span>TypeScript</span>
          <span style={{ marginLeft: 'auto', marginRight: 16 }}>Mobilewright 1.0.1</span>
        </div>
      </div>

      {phones.filter(isDevice).length ? <Phones shots={phones.filter(isDevice)} running={running} /> : null}
      {phones.filter((p) => !isDevice(p)).slice(0, 1).map((w) => (
        <Window key={w.label} shot={w} wide={!phones.some(isDevice)} />
      ))}
    </AbsoluteFill>
  );
};

export const CodeWalk: React.FC<{ walk: Walk }> = ({ walk }) => {
  const font = fitFont(walk);
  let from = 0;
  let shown = 0;
  let code = walk.code;
  let phones = walk.phones ?? [];
  let scroll = 0;
  return (
    <AbsoluteFill style={{ background: '#111' }}>
      {walk.music ? <Audio src={staticFile(walk.music)} volume={walk.musicVolume ?? 0.06} loop /> : null}
      {walk.steps.map((s) => {
        const len = stepFrames(s);
        const prev = shown;
        if (s.showLines) shown = s.showLines;
        if (s.code) code = s.code;
        const stepPhones = s.phones ?? phones;
        // Scroll like an editor: keep the lines being typed or explained in view.
        const total = (s.code ?? code).split('\n').length;
        const cap = capacity(font, s.kind === 'run');
        const want: [number, number] | null =
          s.kind === 'type' ? [(s.typeFrom ?? prev) + 1, s.showLines ?? total]
          : s.focus ? s.focus
          : s.marks?.length ? [Math.min(...s.marks.map((m) => m.line)), Math.max(...s.marks.map((m) => m.line))]
          : s.kind === 'run' ? [Math.max(1, (s.showLines ?? total) - cap + 1), s.showLines ?? total]
          : null;
        const from0 = scroll;
        if (s.kind === 'remember' || s.kind === 'outro') {
          // keep
        } else if (want) {
          const notes = (s.marks ?? []).filter((m) => m.note).length;
          const room = cap - Math.ceil(notes * 1.6);
          if (want[0] - 1 < scroll) scroll = Math.max(0, want[0] - 2);
          else if (want[1] > scroll + room) scroll = Math.max(0, Math.min(want[0] - 2, want[1] - room + 1));
        }
        scroll = Math.max(0, Math.min(scroll, Math.max(0, total - 3))); // like VS Code, scrolling past the end is allowed
        const scrollFrom = from0;
        const scrollTo = scroll;
        if (s.phones && s.kind !== 'run') phones = s.phones; // stills persist; run videos do not
        const el = (
          <Sequence key={s.id} from={from} durationInFrames={len} name={s.id}>
            <StepView walk={walk} step={s} prevShown={prev} code={code} font={font} phones={stepPhones} scrollFrom={scrollFrom} scrollTo={scrollTo} />
            <Audio src={staticFile(s.audio)} />
          </Sequence>
        );
        from += len;
        return el;
      })}
    </AbsoluteFill>
  );
};
