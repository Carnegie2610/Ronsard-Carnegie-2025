import { Mail, Linkedin, MessageCircle, Twitter } from "lucide-react";

const contactChannels = [
  {
    label: "Email",
    value: "ronsard44djoumessi@gmail.com",
    href: "mailto:ronsard44djoumessi@gmail.com",
    Icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "ronsard-carnegie",
    href: "https://www.linkedin.com/in/ronsard-carnegie",
    Icon: Linkedin,
  },
  {
    label: "WhatsApp",
    value: "+237 650 241 086",
    href: "https://wa.me/237650241086",
    Icon: MessageCircle,
  },
  {
    label: "X (Twitter)",
    value: "@Carnegie__",
    href: "https://x.com/Carnegie__",
    Icon: Twitter,
  },
];

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full py-10 px-4 max-w-6xl mx-auto">
      <div className="text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
          Contact Me
        </h1>
        <p className="mt-4 font-body text-lg text-muted-foreground max-w-xl mx-auto">
          Get in touch for opportunities or collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16">
        {/* Contact channels */}
        <div className="flex flex-col gap-4">
          {contactChannels.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-4 p-6 rounded-3xl border border-border/40 bg-card hover:border-primary/30 hover:bg-muted/10 transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 border border-primary/20 shrink-0 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-body text-sm text-muted-foreground">
                  {label}
                </p>
                <p className="font-heading text-lg font-bold text-foreground">
                  {value}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Dummy contact form */}
        <form className="flex flex-col gap-6 p-8 rounded-[2rem] border border-border/40 bg-card">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-body text-sm font-medium text-foreground">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              className="px-4 py-3 rounded-xl border border-border/50 bg-background/50 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-body text-sm font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="john@example.com"
              className="px-4 py-3 rounded-xl border border-border/50 bg-background/50 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="font-body text-sm font-medium text-foreground">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell me about your project..."
              className="px-4 py-3 rounded-xl border border-border/50 bg-background/50 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
            />
          </div>
          <button
            type="button"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-300">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
