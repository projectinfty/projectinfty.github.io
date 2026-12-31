import type { MarkdownInstance } from "astro";
import log from "./log.json";

type Project = { title: string; kind: string; href: string; description?: string };
type Resource = {
  slug: string;
  subject: string;
  related?: string[];
  units?: { group: string; title: string; source: string }[];
  title: string;
  catalogTitle?: string;
  credit: string;
  kind: string;
  source: string;
  sourceTitle?: string;
  author?: string;
  artifacts?: Project[];
  active?: boolean;
  stage?: string;
  finished?: string;
  progress?: { label: string; done: number; total: number };
  repo?: string;
  notes?: string;
};
type Note = MarkdownInstance<{ title: string; draft?: boolean; studyDays?: string[] }>;

const files = import.meta.glob<Note>("../notes/*/*.md", { eager: true });
const resources: Resource[] = log.resources;
const notes = Object.entries(files).flatMap(([path, file]) => {
  const { title, draft, studyDays = [] } = file.frontmatter;
  if (draft && import.meta.env.PROD) return [];
  const [, , slug, name] = path.split("/");
  if (!resources.some(resource => resource.slug === slug) || !title) {
    throw new Error(`Check resource folder and note title in ${path}`);
  }
  const id = name.slice(0, -3);
  return [{ slug, id, title, draft, studyDays, href: `/library/${slug}/${id}/`, file }];
}).sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }));

export const library = resources.map(resource => {
  const entries = notes.filter(note => note.slug === resource.slug);
  const started = resource.active || resource.artifacts?.length || entries.some(note => !note.draft);
  const status = started && !resource.finished ? "In progress" : "On the shelf";
  const hasPage = Boolean(started || resource.finished || resource.units?.length || resource.repo || entries.length);
  return {
    ...resource,
    status,
    hasPage,
    topics: [resource.subject, ...(resource.related ?? [])],
    href: `/library/${resource.slug}/`,
    subjectId: resource.subject.toLowerCase().replace(/\s+/g, "-"),
    entries,
  };
});

export const studyDays: Record<string, string[]> = {};
function record(date: string, title: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date) {
    throw new Error(`Invalid study date for ${title}: ${date}`);
  }
  const titles = studyDays[date] ??= [];
  if (!titles.includes(title)) titles.push(title);
}

for (const [date, titles] of Object.entries<string[]>(log.studyDays)) {
  for (const title of titles) record(date, title);
}

export const trails = library.flatMap(resource => {
  const published = resource.entries.filter(note => !note.draft);
  for (const note of published) {
    for (const day of note.studyDays) record(day, resource.title);
  }
  const latest = published.at(-1);
  if (!resource.active && !resource.finished && !latest) return [];
  return [{
    ...resource,
    notes: resource.notes ?? (latest ? resource.href : undefined),
    stage: resource.stage ?? (latest ? `${latest.title} (latest notes)` : undefined),
    artifacts: [
      ...published.map(({ title, href }) => ({ title, href, kind: "Notes" })),
      ...(resource.artifacts ?? []),
    ],
  }];
});
