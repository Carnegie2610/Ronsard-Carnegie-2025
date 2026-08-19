import { Calendar, Clock } from "lucide-react";

const articles = [
  {
    title: "Building Real-Time Data Pipelines with Node.js and AWS",
    excerpt:
      "A practical look at architecting event-driven systems that keep laboratory equipment in sync across remote APIs.",
    date: "March 12, 2026",
    readTime: "6 min read",
    tag: "Engineering",
  },
  {
    title: "Predictive Delivery Routing with TensorFlow",
    excerpt:
      "How I approached fleet logistics optimization using machine learning models trained on historical route data.",
    date: "February 3, 2026",
    readTime: "8 min read",
    tag: "AI & ML",
  },
  {
    title: "Microservices for EdTech: Lessons from Aardis",
    excerpt:
      "Notes on designing a resilient, strictly-scoped microservices architecture for student performance tracking.",
    date: "December 18, 2025",
    readTime: "5 min read",
    tag: "Architecture",
  },
  {
    title: "Containerized Coding Environments at Scale",
    excerpt:
      "Deploying isolated, disposable cloud coding environments for thousands of learners using Kubernetes.",
    date: "October 27, 2025",
    readTime: "7 min read",
    tag: "DevOps",
  },
];

export default function ArticlesPage() {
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
        {articles.map((article) => (
          <div
            key={article.title}
            className="flex flex-col gap-4 p-8 rounded-[2rem] border border-border/40 bg-card hover:border-primary/20 hover:shadow-lg transition-all duration-300">
            <span className="w-fit px-4 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
              {article.tag}
            </span>
            <h2 className="font-heading text-2xl font-bold text-foreground leading-snug">
              {article.title}
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground font-body mt-auto pt-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-primary" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-primary" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
