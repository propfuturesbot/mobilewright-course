import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { CodeScene } from './scenes/CodeScene';
import { ExerciseScene, RememberScene } from './scenes/CardScenes';
import { ImageScene } from './scenes/ImageScene';
import { RunScene } from './scenes/RunScene';
import { TitleScene } from './scenes/TitleScene';
import { theme } from './theme';
import type { Lecture as LectureData, Segment } from './types';

/** Pause after each narration clip, so a lecture breathes between ideas. */
export const GAP = 0.35;
export const segmentFrames = (s: Segment) => Math.ceil((s.duration + GAP) * theme.fps);
export const lectureFrames = (l: LectureData) => l.segments.reduce((n, s) => n + segmentFrames(s), 0);

const View: React.FC<{ lecture: LectureData; seg: Segment }> = ({ lecture, seg }) => {
  const corner = `${lecture.number}  ${lecture.title}`;
  const v = seg.view;
  switch (v.kind) {
    case 'title':
      return <TitleScene {...v} />;
    case 'image':
      return <ImageScene {...v} />;
    case 'code':
      return <CodeScene corner={corner} {...v} />;
    case 'run':
      return <RunScene corner={corner} {...v} />;
    case 'remember':
      return <RememberScene corner={corner} words={seg.words} {...v} />;
    case 'exercise':
      return <ExerciseScene corner={corner} {...v} />;
  }
};

/** A whole lecture: each segment's audio with its view, one after another. */
export const Lecture: React.FC<{ lecture: LectureData }> = ({ lecture }) => {
  let from = 0;
  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      {lecture.segments.map((seg) => {
        const len = segmentFrames(seg);
        const el = (
          <Sequence key={seg.id} from={from} durationInFrames={len} name={seg.id}>
            <View lecture={lecture} seg={seg} />
            <Audio src={staticFile(seg.audio)} />
          </Sequence>
        );
        from += len;
        return el;
      })}
    </AbsoluteFill>
  );
};
