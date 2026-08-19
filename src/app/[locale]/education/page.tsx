import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    period: "2016 — 2020",
    title: "B.Sc. in Computer Engineering",
    place: "University of Buea",
    description:
      "Focused on software engineering, distributed systems, and applied machine learning.",
  },
  {
    period: "2020 — 2021",
    title: "Full Stack Web Development Bootcamp",
    place: "Kodschull Academy",
    description:
      "Intensive program covering modern JavaScript, React, Node.js, and cloud deployment.",
  },
];

const certifications = [
  {
    year: "2022",
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
  },
  {
    year: "2022",
    title: "TensorFlow Developer Certificate",
    issuer: "Google",
  },
  {
    year: "2023",
    title: "Certified Kubernetes Application Developer (CKAD)",
    issuer: "The Linux Foundation",
  },
  {
    year: "2024",
    title: "HashiCorp Certified: Terraform Associate",
    issuer: "HashiCorp",
  },
];

export default function EducationPage() {
  return (
    <div className="flex flex-col w-full py-10 px-4 max-w-6xl mx-auto">
      <div className="text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
          Education
        </h1>
        <p className="mt-4 font-body text-lg text-muted-foreground max-w-xl mx-auto">
          My academic qualifications and certifications.
        </p>
      </div>

      {/* Education Timeline */}
      <div className="mt-16">
        <div className="flex items-center gap-3 mb-8">
          <GraduationCap className="w-6 h-6 text-primary" />
          <h2 className="font-heading text-2xl md:text-3xl font-bold tracking-tight">
            Academic Background
          </h2>
        </div>
        <div className="flex flex-col divide-y divide-border/40 border-t border-b border-border/40">
          {education.map((item) => (
            <div
              key={item.title}
              className="flex flex-col md:flex-row md:items-start gap-2 md:gap-10 py-8">
              <span className="font-body text-sm font-semibold text-primary md:w-40 shrink-0">
                {item.period}
              </span>
              <div>
                <h3 className="font-heading text-xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="font-body text-muted-foreground mt-1">
                  {item.place}
                </p>
                <p className="font-body text-muted-foreground mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="mt-20">
        <div className="flex items-center gap-3 mb-8">
          <Award className="w-6 h-6 text-primary" />
          <h2 className="font-heading text-2xl md:text-3xl font-bold tracking-tight">
            Certifications
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="flex flex-col gap-2 p-6 rounded-3xl border border-border/40 bg-card hover:bg-muted/10 transition-colors duration-300">
              <span className="font-body text-sm font-semibold text-primary">
                {cert.year}
              </span>
              <h3 className="font-heading text-lg font-bold text-foreground">
                {cert.title}
              </h3>
              <p className="font-body text-muted-foreground">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
