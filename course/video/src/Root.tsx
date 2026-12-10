import React from 'react';
import { Composition } from 'remotion';
import { Lecture, lectureFrames } from './Lecture';
import { TitleScene } from './scenes/TitleScene';
import { theme } from './theme';
import { lectures } from './lectures';
import { walks } from './walks';
import { CodeWalk, walkFrames } from './scenes/CodeWalk';

export const Root: React.FC = () => (
  <>
    {lectures.map((l) => (
      <React.Fragment key={l.id}>
        <Composition
          id={`L${l.id}`}
          component={Lecture}
          durationInFrames={lectureFrames(l)}
          fps={theme.fps}
          width={theme.width}
          height={theme.height}
          defaultProps={{ lecture: l }}
        />
        {/* The Udemy thumbnail / preview image, from the same title scene. */}
        {/* Render its last frame (--frame=59), when the title has finished animating in. */}
        <Composition
          id={`Thumb${l.id}`}
          component={TitleScene}
          durationInFrames={60}
          fps={theme.fps}
          width={theme.width}
          height={theme.height}
          defaultProps={{ ...(l.segments[0].view as { number: string; title: string; section: string; image: string }) }}
        />
      </React.Fragment>
    ))}
    {walks.map(({ id, walk }) => (
      <Composition key={`code-${id}`} id={`Code${id}`} component={CodeWalk} durationInFrames={walkFrames(walk)} fps={theme.fps} width={theme.width} height={theme.height} defaultProps={{ walk }} />
    ))}
  </>
);
