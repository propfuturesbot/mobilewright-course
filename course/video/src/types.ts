export type Word = { word: string; start: number; end: number };

/** One narration clip and what the screen shows while it plays. */
export type Segment = {
  id: string;
  audio: string; // file in public/
  duration: number; // seconds
  words: Word[];
  view: View;
};

export type View =
  | { kind: 'title'; number: string; title: string; section: string; image: string }
  | { kind: 'image'; image: string; caption?: string; kenBurns?: 'in' | 'out' }
  | {
      kind: 'code';
      file: string;
      code: string; // the whole file as it will be at the end of the lesson
      showLines: number; // how many lines are visible in this segment
      typeFrom: number; // lines from this index type in during the segment
      highlight?: [number, number]; // 1-based inclusive line range to glow
      phone?: string; // still image of the phone screen at this point
      method?: { name: string; text: string };
      stage: 'say' | 'why' | 'method';
      warn?: boolean; // a wrong way, shown as a warning
    }
  | {
      kind: 'run';
      phones: { label: string; video: string }[];
      terminal: { text: string; tone?: 'ok' | 'bad' | 'plain' }[];
    }
  | { kind: 'remember'; title: string; points: string[] }
  | { kind: 'exercise'; title: string; text: string; code?: string };

export type Lecture = {
  id: string;
  number: string;
  title: string;
  section: string;
  segments: Segment[];
};
