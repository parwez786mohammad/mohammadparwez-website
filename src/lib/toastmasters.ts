import type { CollectionEntry } from 'astro:content';

// The Dynamic Leadership Path curriculum. Level 1's projects are known; levels 2-5
// will get real project names added here as they're reached. Individual speech
// records (title, date, video) live in src/content/speeches/ and are matched in
// by pathwayLevel + projectNumber, so new speeches never require a page edit.
export type PathwayProject = { number: number; name: string; parts?: { number: number; name: string }[] };

export const pathwayLevels: { level: number; projects: PathwayProject[] }[] = [
  {
    level: 1,
    projects: [
      { number: 1, name: 'Ice Breaker' },
      { number: 2, name: 'Writing a Speech with Purpose' },
      { number: 3, name: 'Introduction to Vocal Variety and Body Language' },
      {
        number: 4,
        name: 'Evaluation and Feedback',
        parts: [
          { number: 1, name: 'First speech' },
          { number: 2, name: 'Second speech, based on the feedback received' },
          { number: 3, name: 'Act as an evaluator in the club, applying what I learned' },
        ],
      },
    ],
  },
  { level: 2, projects: [] as PathwayProject[] },
  { level: 3, projects: [] as PathwayProject[] },
  { level: 4, projects: [] as PathwayProject[] },
  { level: 5, projects: [] as PathwayProject[] },
];

type Speech = CollectionEntry<'speeches'>;

const isDone = (s?: Speech) => s?.data.status === 'Completed';

/** The speech record for a project, or for one part of a multi-part project. */
export function findSpeech(speeches: Speech[], level: number, projectNumber: number, part?: number) {
  return speeches.find(
    (s) => s.data.pathwayLevel === level && s.data.projectNumber === projectNumber && (part === undefined || s.data.part === part),
  );
}

/** Completed / In Progress / Upcoming. A multi-part project is completed only when every part is. */
export function projectStatus(speeches: Speech[], level: number, project: PathwayProject) {
  if (!project.parts) return isDone(findSpeech(speeches, level, project.number)) ? 'Completed' : 'Upcoming';
  const done = project.parts.filter((pt) => isDone(findSpeech(speeches, level, project.number, pt.number))).length;
  return done === project.parts.length ? 'Completed' : done > 0 ? 'In Progress' : 'Upcoming';
}

/** Newest first; undated speeches last. */
export function sortSpeeches(speeches: Speech[]) {
  return [...speeches].sort((a, b) => {
    if (a.data.date && b.data.date) return b.data.date.valueOf() - a.data.date.valueOf();
    if (a.data.date) return -1;
    if (b.data.date) return 1;
    return 0;
  });
}

/** Progress through the current (highest known) level, plus the latest speech and any awards. */
export function pathwayProgress(speeches: Speech[]) {
  const level = [...pathwayLevels].reverse().find((l) => l.projects.length > 0) ?? pathwayLevels[0];
  const completed = level.projects.filter((p) => projectStatus(speeches, level.level, p) === 'Completed').length;
  const sorted = sortSpeeches(speeches);
  return {
    level: level.level,
    completed,
    total: level.projects.length,
    latest: sorted[0],
    awarded: sorted.filter((s) => s.data.award),
  };
}

export function formatDate(date: Date, month: 'short' | 'long' = 'short') {
  return date.toLocaleDateString('en-US', { month, day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function getYouTubeId(url?: string) {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return match ? match[1] : null;
}
