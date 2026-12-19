import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, e.g. "2026-03-12" */
  date: string;
  tag: string;
  readTime: string;
  content: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "content/articles");
const WORDS_PER_MINUTE = 200;

function readArticle(fileName: string): Article & { draft: boolean } {
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, fileName), "utf8");
  const { data, content } = matter(raw);

  for (const field of ["title", "excerpt", "date", "tag"]) {
    if (!data[field]) {
      throw new Error(`content/articles/${fileName} is missing "${field}"`);
    }
  }

  const words = content.trim().split(/\s+/).length;

  return {
    slug: fileName.replace(/\.md$/, ""),
    title: data.title,
    excerpt: data.excerpt,
    // YAML turns unquoted dates into Date objects
    date:
      data.date instanceof Date
        ? data.date.toISOString().slice(0, 10)
        : String(data.date),
    tag: data.tag,
    readTime: `${Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))} min read`,
    content,
    draft: data.draft === true,
  };
}

/** All articles, newest first. Drafts are only visible in development. */
export function getArticles(): Article[] {
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((fileName) => fileName.endsWith(".md"))
    .map(readArticle)
    .filter(
      (article) => !article.draft || process.env.NODE_ENV === "development",
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticleBySlug(slug: string) {
  return getArticles().find((article) => article.slug === slug);
}
