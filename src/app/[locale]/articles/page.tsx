import type { Metadata } from "next";
import ArticleCard from "@/components/organisms/ArticleCard";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articles | DJOUMESSI Ronsard Carnegie",
  description: "Articles on software engineering, AI, architecture and DevOps.",
};

export default function ArticlesPage() {
  const articles = getArticles();

  return (
    <div className="flex flex-col w-full py-10 px-4 max-w-6xl mx-auto">
      <div className="text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
          Articles
        </h1>
        <p className="mt-4 font-body text-lg text-muted-foreground max-w-xl mx-auto">
          Read my latest articles and insights.
        </p>
      </div>

      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center font-body text-muted-foreground">
          No articles yet. Check back soon.
        </p>
      )}
    </div>
  );
}
