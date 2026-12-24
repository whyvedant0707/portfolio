import { promises as fs } from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  status: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog');

function parsePost(slug: string, source: string): BlogPost {
  const { data, content } = matter(source);

  return {
    slug,
    title: String(data.title ?? slug),
    excerpt: String(data.excerpt ?? ''),
    content,
    date: String(data.date ?? '2025-01-01'),
    readTime: String(data.readTime ?? '5 min'),
    category: String(data.category ?? 'Engineering'),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    status: String(data.status ?? 'published'),
  };
}

export async function getAllPosts(): Promise<BlogPostMeta[]> {
  try {
    const files = await fs.readdir(CONTENT_DIR);
    const mdxFiles = files.filter((f) => f.endsWith('.mdx') || f.endsWith('.md'));

    const posts = await Promise.all(
      mdxFiles.map(async (file) => {
        const slug = file.replace(/\.(mdx|md)$/, '');
        const filePath = path.join(CONTENT_DIR, file);
        const source = await fs.readFile(filePath, 'utf-8');
        const { content: _content, ...meta } = parsePost(slug, source);
        void _content;
        return meta;
      })
    );

    return posts
      .filter((post) => post.status === 'published')
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  // Guard against path traversal
  if (!/^[a-z0-9-]+$/i.test(slug)) {
    return null;
  }

  for (const ext of ['.mdx', '.md']) {
    try {
      const filePath = path.join(CONTENT_DIR, `${slug}${ext}`);
      const source = await fs.readFile(filePath, 'utf-8');
      const post = parsePost(slug, source);
      return post.status === 'published' ? post : null;
    } catch {
      // Try next extension
    }
  }

  return null;
}

export function extractHeadings(markdown: string): { id: string; text: string; level: number }[] {
  const headings: { id: string; text: string; level: number }[] = [];
  let inCodeBlock = false;

  for (const line of markdown.split('\n')) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const text = match[2].replace(/[`*_~]/g, '').trim();
      const id = slugifyHeading(text);
      headings.push({ id, text, level: match[1].length });
    }
  }

  return headings;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
