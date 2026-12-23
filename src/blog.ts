export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags?: string[];
}

const files = import.meta.glob('./pages/blog/*.md', { eager: true }) as Record<string, any>;

/** All blog posts, newest first. */
export function getPosts(): Post[] {
  return Object.entries(files)
    .map(([path, post]) => ({
      slug: path.split('/').pop()!.replace('.md', ''),
      ...post.frontmatter,
    }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
