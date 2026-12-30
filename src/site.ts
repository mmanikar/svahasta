import { getCollection } from 'astro:content';

export const author = 'Mukund';

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// Drafts show up in `npm run dev` only, never in a build.
export async function getPosts() {
  const posts = await getCollection('writing', (p) => import.meta.env.DEV || !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const projects: { name: string; description: string; url: string }[] = [
  // { name: 'Project name', description: 'One line on what it does.', url: 'https://…' },
];
