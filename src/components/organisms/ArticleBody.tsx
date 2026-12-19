import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  h2: ({ children }) => (
    <h2 className="font-heading text-2xl md:text-3xl font-bold tracking-tight text-foreground mt-12 mb-4">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mt-8 mb-3">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="my-5">{children}</p>,
  ul: ({ children }) => (
    <ul className="list-disc ps-6 my-5 space-y-2 marker:text-primary">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal ps-6 my-5 space-y-2 marker:text-primary">
      {children}
    </ol>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-primary underline underline-offset-4 hover:no-underline">
      {children}
    </a>
  ),
  strong: ({ children }) => (
    <strong className="font-bold text-foreground">{children}</strong>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-s-4 border-primary ps-6 my-6 italic">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="px-1.5 py-0.5 rounded-md bg-primary/10 text-foreground font-mono text-[0.85em]">
      {children}
    </code>
  ),
  // Reset the inline-code pill when the code is inside a block
  pre: ({ children }) => (
    <pre
      tabIndex={0}
      className="my-6 p-5 rounded-2xl overflow-x-auto bg-[#0d0630] border border-border/40 text-sm leading-relaxed [&_code]:p-0 [&_code]:bg-transparent [&_code]:text-gray-100 [&_code]:text-sm">
      {children}
    </pre>
  ),
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element -- Markdown images have no known dimensions
    <img src={src} alt={alt ?? ""} className="rounded-2xl my-8 w-full" />
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full text-start text-base">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-border p-3 text-start text-foreground">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-border/40 p-3">{children}</td>
  ),
};

export default function ArticleBody({ content }: { content: string }) {
  return (
    <div className="font-body text-muted-foreground text-base md:text-lg leading-relaxed">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </Markdown>
    </div>
  );
}
