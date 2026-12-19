import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ArticleMeta from "@/components/molecules/ArticleMeta";
import ArticleBody from "@/components/organisms/ArticleBody";
import { getArticleBySlug } from "@/lib/articles";

type ArticlePageProps = { params: Promise<{ slug: string }> };

// No generateStaticParams: the locale is read from cookies in src/i18n/request.ts,
// so a prerendered route fails at runtime ("changed from static to dynamic").

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const article = getArticleBySlug((await params).slug);
  if (!article) return {};

  return {
    title: `${article.title} | DJOUMESSI Ronsard Carnegie`,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticleBySlug((await params).slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="flex flex-col w-full py-10 px-4 max-w-3xl mx-auto">
      <Link
        href="/articles"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-body text-sm mb-8 w-fit">
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        Back to Articles
      </Link>

      <header className="flex flex-col gap-6 pb-8 mb-4 border-b border-border/40">
        <span className="w-fit px-4 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
          {article.tag}
        </span>
        <h1 className="font-heading text-3xl md:text-5xl font-bold tracking-tight leading-tight">
          {article.title}
        </h1>
        <p className="font-body text-lg text-muted-foreground leading-relaxed">
          {article.excerpt}
        </p>
        <ArticleMeta article={article} />
      </header>

      <ArticleBody content={article.content} />
    </article>
  );
}
