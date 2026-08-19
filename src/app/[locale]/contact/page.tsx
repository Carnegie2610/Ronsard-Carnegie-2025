import { Mail, Linkedin, MessageCircle, Twitter } from "lucide-react";
import ContactForm from "@/components/organisms/ContactForm";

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

        <ContactForm />
      </div>
    </div>
  );
}
