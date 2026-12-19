import { Calendar, Clock } from "lucide-react";
import type { Article } from "@/lib/articles";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export default function ArticleMeta({
  article,
}: {
  article: Pick<Article, "date" | "readTime">;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground font-body">
      <div className="flex items-center gap-1.5">
        <Calendar className="w-4 h-4 text-primary" aria-hidden="true" />
        <time dateTime={article.date}>
          {dateFormatter.format(new Date(article.date))}
        </time>
      </div>
      <div className="flex items-center gap-1.5">
        <Clock className="w-4 h-4 text-primary" aria-hidden="true" />
        <span>{article.readTime}</span>
      </div>
    </div>
  );
}
