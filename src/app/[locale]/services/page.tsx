const services = [
  {
    num: "01",
    title: "Web Development",
    description:
      "Building scalable, responsive, and high-performance web applications tailored to your specific business needs using modern framework architectures.",
  },
  {
    num: "02",
    title: "Mobile Apps",
    description:
      "Crafting seamless cross-platform mobile experiences that offer native-like performance and highly intuitive user interfaces.",
  },
  {
    num: "03",
    title: "AI Solutions",
    description:
      "Integration of artificial intelligence and machine learning into your products. Automation, predictive analytics, and intelligent systems.",
  },
  {
    num: "04",
    title: "DevOps & Automation",
    description:
      "CI/CD pipeline setup, infrastructure as code, containerization with Docker/Kubernetes, and monitoring solutions for optimal performance.",
  },
  {
    num: "05",
    title: "Facebook Ads",
    description:
      "Targeted data-driven marketing campaigns designed to maximize ROI, generate qualified leads, and aggressively expand your digital footprint.",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full py-10 px-4 max-w-6xl mx-auto">
      <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
        My Services
      </h1>
      <div className="w-20 h-1.5 bg-primary rounded-full mt-6"></div>
      <p className="mt-6 font-body text-lg text-muted-foreground max-w-xl">
        Delivering end-to-end technological solutions designed to scale,
        perform, and drive business growth.
      </p>

      <div className="flex flex-col divide-y divide-border/40 border-t border-b border-border/40 mt-16">
        {services.map((service) => (
          <div
            key={service.num}
            className="group relative flex flex-col md:flex-row md:items-center gap-4 md:gap-10 py-10 hover:bg-muted/10 transition-colors duration-300">
            <span className="font-heading text-3xl md:text-4xl font-bold text-muted-foreground/30 group-hover:text-primary/40 transition-colors md:w-20 shrink-0">
              {service.num}
            </span>
            <h3 className="text-2xl font-heading font-bold text-foreground md:w-72 shrink-0">
              {service.title}
            </h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
