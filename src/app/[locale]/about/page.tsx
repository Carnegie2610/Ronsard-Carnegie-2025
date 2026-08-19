import Image from "next/image";
import { MapPin, Mail, Linkedin, Twitter } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full py-10 px-4 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
        <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-[2rem] overflow-hidden border border-primary/20 shrink-0">
          <Image
            src="/assets/r-home-landing.jpg"
            alt="DJOUMESSI Ronsard Carnegie"
            fill
            sizes="256px"
            className="object-cover object-center"
          />
        </div>

        <div className="flex flex-col gap-6 text-center md:text-left">
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
              About Me
            </h1>
            <div className="w-20 h-1.5 bg-primary rounded-full mt-6 mx-auto md:mx-0"></div>
          </div>

          <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-2xl">
            I&apos;m DJOUMESSI Ronsard Carnegie, an AI Engineer & Full Stack
            Developer based in Buea, Cameroon. My mission is transforming
            digital visions into reality with innovative, custom-made
            solutions — from intelligent AI models to beautiful frontends and
            scalable software architecture.
          </p>

          <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Over the years I&apos;ve worked across SaaS platforms, EdTech
            products, AI-driven logistics tools, and DevOps automation,
            always combining technical depth with a strong sense of design
            and business impact.
          </p>

          <div className="flex items-center justify-center md:justify-start gap-1.5 text-muted-foreground font-body">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Buea, Cameroon</span>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3 pt-2">
            <a
              href="mailto:ronsard44djoumessi@gmail.com"
              aria-label="Email"
              className="p-2.5 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all">
              <Mail size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/ronsard-carnegie"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all">
              <Linkedin size={18} />
            </a>
            <a
              href="https://x.com/Carnegie__"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="p-2.5 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all">
              <Twitter size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Quick Facts */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-12 border-t border-border/40">
        <div className="flex flex-col gap-1 text-center md:text-left">
          <span className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            20+
          </span>
          <span className="font-body text-sm text-muted-foreground font-medium">
            Projects Completed
          </span>
        </div>
        <div className="flex flex-col gap-1 text-center md:text-left">
          <span className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            7+
          </span>
          <span className="font-body text-sm text-muted-foreground font-medium">
            Years Experience
          </span>
        </div>
        <div className="flex flex-col gap-1 text-center md:text-left">
          <span className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            98%
          </span>
          <span className="font-body text-sm text-muted-foreground font-medium">
            Client Satisfaction
          </span>
        </div>
        <div className="flex flex-col gap-1 text-center md:text-left">
          <span className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            12+
          </span>
          <span className="font-body text-sm text-muted-foreground font-medium">
            Technologies Mastered
          </span>
        </div>
      </div>
    </div>
  );
}
