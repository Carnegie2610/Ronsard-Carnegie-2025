import Link from "next/link";
import ArticleMeta from "@/components/molecules/ArticleMeta";
import type { Article } from "@/lib/articles";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="flex flex-col gap-4 p-6 md:p-8 rounded-[2rem] border border-border/40 bg-card hover:border-primary/20 hover:shadow-lg transition-all duration-300 group">
      <span className="w-fit px-4 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
        {article.tag}
      </span>
      <h3 className="font-heading text-2xl font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
        {article.title}
      </h3>
      <p className="font-body text-muted-foreground leading-relaxed">
        {article.excerpt}
      </p>
      <div className="mt-auto pt-4">
        <ArticleMeta article={article} />
      </div>
    </Link>
  );
}
