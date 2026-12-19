import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
	ArrowDown,
	MapPin,
	Lightbulb,
	Users,
	Code,
	BrainCircuit,
	Target,
	Award,
	Sparkles,
	Clock,
	ShieldCheck,
	Globe,
	Calendar,
} from "lucide-react";
import { FaAws } from "react-icons/fa";
import {
	SiDocker,
	SiKubernetes,
	SiTerraform,
	SiGo,
	SiNodedotjs,
	SiPython,
	SiReact,
	SiVuedotjs,
	SiPostgresql,
	SiMongodb,
	SiRedis,
} from "react-icons/si";
import { projects } from "@/lib/projects-data";
import { getArticles } from "@/lib/articles";
import ArticleCard from "@/components/organisms/ArticleCard";
import ProjectCard from "@/components/organisms/ProjectCard";
import TestimonialsCarousel from "@/components/organisms/TestimonialsCarousel";

// ...
// Hero Section content up to Scroll Down SVG
// ...

const HomePage = () => {
	const latestArticles = getArticles().slice(0, 2);

	return (
		<div className="flex flex-col w-full h-full pb-10">
			{/* Hero Container */}
			<div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8 pt-6 lg:pt-16">
				{/* Left Column: Text & Content */}
				<div className="flex flex-col items-start text-left w-full lg:w-[55%] space-y-6 relative">
					{/* Subtle glow behind the text content */}
					<div className="absolute top-[20%] -left-[10%] w-[500px] h-[500px] bg-primary/10 blur-[140px] rounded-full pointer-events-none -z-10"></div>

					<div className="flex items-center gap-4 text-primary text-sm sm:text-base font-mono font-semibold tracking-[0.2em] uppercase">
						<div className="w-12 h-[2px] bg-primary"></div>
						<span>Hello, I&apos;m</span>
					</div>

					<h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
						DJOUMESSI
						<span className="block text-primary">Ronsard Carnegie</span>
					</h1>

					<div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-muted-foreground font-body text-base md:text-lg">
						<span className="font-medium text-foreground">
							AI Engineer & Full Stack Developer
						</span>
						<div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-primary/40"></div>
						<div className="flex items-center gap-1.5">
							<MapPin className="w-4 h-4 text-primary" />
							<span>Cameroon, Buea</span>
						</div>
					</div>

					<p className="font-body text-muted-foreground text-base md:text-lg max-w-xl leading-relaxed">
						Transforming digital visions into reality with innovative and
						custom-made solutions. Expertise in building AI models, beautiful
						Frontend, and scalable software architecture.
					</p>

					<div className="pt-2">
						<Link
							href="/contact"
							className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold rounded-[2rem] transition-all duration-300 bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105 active:scale-95">
							Let&apos;s Talk
						</Link>
					</div>

					{/* Statistics Block */}
					<div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-10 border-t border-border/40 w-full mt-6">
						<div className="flex flex-col gap-1">
							<span className="font-heading text-4xl md:text-5xl font-bold text-foreground">
								20+
							</span>
							<span className="font-body text-sm text-muted-foreground font-medium">
								Projects Completed
							</span>
						</div>
						<div className="flex flex-col gap-1">
							<span className="font-heading text-4xl md:text-5xl font-bold text-foreground">
								98%
							</span>
							<span className="font-body text-sm text-muted-foreground font-medium">
								Client Satisfaction
							</span>
						</div>
						<div className="flex flex-col gap-1">
							<span className="font-heading text-4xl md:text-5xl font-bold text-foreground">
								7+
							</span>
							<span className="font-body text-sm text-muted-foreground font-medium">
								Years Experience
							</span>
						</div>
					</div>
				</div>

				{/* Right Column: Image */}
				<div className="w-full lg:w-[40%] flex justify-center lg:justify-end relative mb-12 lg:mb-0">
					{/* Central glow between text and image - Pulsing Bulb Effect */}
					<div className="absolute top-1/2 -left-[20%] -translate-y-1/2 w-[350px] h-[350px] bg-primary/40 blur-[100px] animate-pulse rounded-full pointer-events-none hidden lg:block -z-10"></div>

					<div className="relative w-full max-w-[420px] lg:max-w-full h-[500px] md:h-[600px] lg:h-[680px] rounded-[3rem] overflow-hidden border border-primary/20 shadow-[0_0_60px_-15px] shadow-primary/30 group hover:shadow-[0_0_80px_-15px] hover:shadow-primary/50 transition-all duration-500">
						{/* Glow effect inside image bounds */}
						<div className="absolute inset-0 bg-primary/10 blur-[80px] -z-10 group-hover:bg-primary/20 transition-colors duration-500"></div>

						<Image
							src="/assets/r-home-landing.jpg"
							alt="Ronsard Carnegie"
							fill
							sizes="(max-width: 1023px) 100vw, 50vw"
							className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
							priority
						/>

						{/* Floating Badge: Available */}
						<div className="absolute top-7 right-7 z-10 flex items-center gap-2 px-4 py-2 rounded-full bg-background/80 backdrop-blur-xl border border-primary/20 shadow-lg">
							<span className="relative flex h-2.5 w-2.5">
								<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
								<span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
							</span>
							<span className="font-body text-sm font-semibold text-foreground">
								Available for work
							</span>
						</div>

						{/* Floating Badge: Engineer */}
						<div className="absolute bottom-7 left-7 z-10 flex items-center gap-2 px-4 py-2 rounded-full bg-background/80 backdrop-blur-xl border border-primary/20 shadow-lg">
							<Sparkles className="w-4 h-4 text-primary" />
							<span className="font-body text-sm font-semibold text-foreground">
								Engineer
							</span>
						</div>
					</div>
				</div>
			</div>

			{/* Scroll Down SVG */}
			<div className="w-full flex justify-center pt-24 pb-8">
				<div className="flex flex-col items-center gap-2 animate-bounce cursor-pointer text-muted-foreground hover:text-primary transition-colors">
					<span className="font-body text-xs font-semibold tracking-widest uppercase">
						Scroll Down
					</span>
					<ArrowDown className="w-5 h-5" />
				</div>
			</div>

			{/* Marquee Section */}
			<section className="w-full py-16 overflow-hidden flex flex-col items-center">
				<p className="text-muted-foreground font-body text-sm tracking-widest uppercase mb-8 font-medium">
					Trusted by
				</p>
				<div className="relative flex overflow-hidden w-full max-w-5xl [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
					<div className="flex w-max animate-marquee hover:[animation-play-state:paused] group">
						{/* Array doubled for endless loop visual buffer */}
						{[...Array(6)].map((_, i) => (
							<div
								key={i}
								className="flex gap-16 px-8 items-center opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300">
								<div className="relative w-32 h-12">
									<Image
										src="/trusted companies/nextise.png"
										alt="Nextise"
										fill
										className="object-contain"
									/>
								</div>
								<div className="relative w-32 h-12">
									<Image
										src="/trusted companies/Logo Kodschul.png"
										alt="Kodschul"
										fill
										className="object-contain"
									/>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* About Section */}
			<section className="w-full py-24 flex flex-col md:flex-row items-start justify-between gap-12 max-w-6xl mx-auto border-t border-border/40">
				<div className="md:w-1/3">
					<div className="flex items-center gap-4 text-primary text-sm sm:text-base font-mono font-semibold tracking-[0.2em] uppercase">
						<div className="w-12 h-[2px] bg-primary"></div>
						<span>About Me</span>
					</div>
				</div>
				<div className="md:w-2/3 flex flex-col gap-6 font-body text-lg text-muted-foreground leading-relaxed">
					<p className="text-2xl text-foreground font-heading">
						AI Engineer & Full Stack Developer
					</p>
					<p>
						Based in Buea, Cameroon, I&apos;m on a mission to transform digital
						visions into reality with innovative, custom-made solutions.
						Whether it&apos;s building intelligent AI models, crafting
						beautiful frontend experiences, or architecting scalable systems,
						I bring the same care and precision to every project I touch.
					</p>
					<p>
						Passionate about technological innovation, I transform complex
						challenges into elegant and high-performing solutions. My approach
						combines cutting-edge technical expertise with strategic vision to
						create exceptional digital experiences.
					</p>
				</div>
			</section>

			{/* Skills Grid */}
			<section className="w-full py-24 max-w-6xl mx-auto">
				<h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-center mb-16">
					My Expertise
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					<div className="bg-card flex flex-col border border-border/40 p-8 rounded-3xl hover:bg-muted/10 transition-colors duration-300 group">
						<div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 border border-primary/20 mb-8 transition-transform group-hover:scale-110">
							<Lightbulb className="w-6 h-6 text-primary" />
						</div>
						<h3 className="font-heading text-2xl font-bold mb-3 text-foreground">
							Innovation
						</h3>
						<p className="font-body text-muted-foreground leading-relaxed">
							Cutting-edge technologies and avant-garde solutions
						</p>
					</div>

					<div className="bg-card flex flex-col border border-border/40 p-8 rounded-3xl hover:bg-muted/10 transition-colors duration-300 group">
						<div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 border border-primary/20 mb-8 transition-transform group-hover:scale-110">
							<Users className="w-6 h-6 text-primary" />
						</div>
						<h3 className="font-heading text-2xl font-bold mb-3 text-foreground">
							Collaboration
						</h3>
						<p className="font-body text-muted-foreground leading-relaxed">
							Agile approach and transparent communication
						</p>
					</div>

					<div className="bg-card flex flex-col border border-border/40 p-8 rounded-3xl hover:bg-muted/10 transition-colors duration-300 group">
						<div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 border border-primary/20 mb-8 transition-transform group-hover:scale-110">
							<Code className="w-6 h-6 text-primary" />
						</div>
						<h3 className="font-heading text-2xl font-bold mb-3 text-foreground">
							Development
						</h3>
						<p className="font-body text-muted-foreground leading-relaxed">
							Modern web applications with best practices
						</p>
					</div>

					<div className="bg-card flex flex-col border border-border/40 p-8 rounded-3xl hover:bg-muted/10 transition-colors duration-300 group">
						<div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 border border-primary/20 mb-8 transition-transform group-hover:scale-110">
							<BrainCircuit className="w-6 h-6 text-primary" />
						</div>
						<h3 className="font-heading text-2xl font-bold mb-3 text-foreground">
							AI & ML
						</h3>
						<p className="font-body text-muted-foreground leading-relaxed">
							Intelligent systems and automation
						</p>
					</div>

					<div className="bg-card flex flex-col border border-border/40 p-8 rounded-3xl hover:bg-muted/10 transition-colors duration-300 group">
						<div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 border border-primary/20 mb-8 transition-transform group-hover:scale-110">
							<Target className="w-6 h-6 text-primary" />
						</div>
						<h3 className="font-heading text-2xl font-bold mb-3 text-foreground">
							Strategy
						</h3>
						<p className="font-body text-muted-foreground leading-relaxed">
							Digital transformation consulting
						</p>
					</div>

					<div className="bg-card flex flex-col border border-border/40 p-8 rounded-3xl hover:bg-muted/10 transition-colors duration-300 group">
						<div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 border border-primary/20 mb-8 transition-transform group-hover:scale-110">
							<Award className="w-6 h-6 text-primary" />
						</div>
						<h3 className="font-heading text-2xl font-bold mb-3 text-foreground">
							Excellence
						</h3>
						<p className="font-body text-muted-foreground leading-relaxed">
							Quality-driven delivery and support
						</p>
					</div>
				</div>
			</section>

			{/* Tools & Tech Grid */}
			<section className="w-full py-24 flex flex-col items-center max-w-5xl mx-auto border-t border-border/40">
				<h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-center mb-12">
					Tools & Technology
				</h2>
				<div className="flex flex-wrap justify-center gap-4">
					{[
						{ name: "AWS", Icon: FaAws },
						{ name: "Docker", Icon: SiDocker },
						{ name: "Kubernetes", Icon: SiKubernetes },
						{ name: "Terraform", Icon: SiTerraform },
						{ name: "Go", Icon: SiGo },
						{ name: "Node.js", Icon: SiNodedotjs },
						{ name: "Python", Icon: SiPython },
						{ name: "React", Icon: SiReact },
						{ name: "Vue.js", Icon: SiVuedotjs },
						{ name: "PostgreSQL", Icon: SiPostgresql },
						{ name: "MongoDB", Icon: SiMongodb },
						{ name: "Redis", Icon: SiRedis },
					].map(({ name, Icon }) => (
						<div
							key={name}
							className="flex items-center gap-3 px-8 py-4 rounded-full border border-border/50 bg-background/50 hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 text-foreground font-body text-base md:text-lg font-medium cursor-default shadow-sm hover:shadow-md">
							<Icon className="w-5 h-5 text-primary" />
							{name}
						</div>
					))}
				</div>
			</section>

			{/* What I Do / Services */}
			<section className="w-full py-24 max-w-6xl mx-auto border-t border-border/40">
				<div className="flex items-center gap-4 text-primary text-sm sm:text-base font-mono font-semibold tracking-[0.2em] uppercase mb-6">
					<div className="w-12 h-[2px] bg-primary"></div>
					<span>What I Do</span>
				</div>

				<div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
					<div>
						<h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
							My Services
						</h2>
						<div className="w-20 h-1.5 bg-primary rounded-full mt-6"></div>
						<p className="text-muted-foreground font-body max-w-md text-lg mt-6">
							Delivering end-to-end technological solutions designed to scale,
							perform, and drive business growth.
						</p>
					</div>
					<Link
						href="/services"
						className="shrink-0 px-6 py-3 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-bold text-sm tracking-wide">
						View My Services
					</Link>
				</div>

				<div className="flex flex-col divide-y divide-border/40 border-t border-b border-border/40">
					{[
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
					].map((service) => (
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
			</section>

			{/* Featured Projects */}
			<section className="w-full py-24 max-w-6xl mx-auto border-t border-border/40">
				<div className="flex items-center gap-4 text-primary text-sm sm:text-base font-mono font-semibold tracking-[0.2em] uppercase mb-6">
					<div className="w-12 h-[2px] bg-primary"></div>
					<span>Portfolio</span>
				</div>

				<div className="mb-16">
					<h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
						Featured Projects
					</h2>
					<div className="w-20 h-1.5 bg-primary rounded-full mt-6"></div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
					{projects.map((project) => (
						<ProjectCard key={project.slug} project={project} />
					))}
				</div>

				<div className="flex justify-center mt-16">
					<Link
						href="/projects"
						className="px-6 py-3 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-bold text-sm tracking-wide">
						View All Projects
					</Link>
				</div>
			</section>

			{/* Latest Articles */}
			{latestArticles.length > 0 && (
				<section className="w-full py-24 max-w-6xl mx-auto border-t border-border/40">
					<div className="flex items-center gap-4 text-primary text-sm sm:text-base font-mono font-semibold tracking-[0.2em] uppercase mb-6">
						<div className="w-12 h-[2px] bg-primary"></div>
						<span>Blog</span>
					</div>

					<div className="mb-16">
						<h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
							Latest Articles
						</h2>
						<div className="w-20 h-1.5 bg-primary rounded-full mt-6"></div>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						{latestArticles.map((article) => (
							<ArticleCard key={article.slug} article={article} />
						))}
					</div>

					<div className="flex justify-center mt-16">
						<Link
							href="/articles"
							className="px-6 py-3 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-white transition-all duration-300 font-bold text-sm tracking-wide">
							View All Articles
						</Link>
					</div>
				</section>
			)}

			{/* Testimonials */}
			<section className="w-full py-24 max-w-6xl mx-auto border-t border-border/40">
				<h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-center mb-16">
					Client Reviews
				</h2>
				<TestimonialsCarousel
					reviews={[
						{
							name: "John N.",
							title: "Tech Startup Founder",
							text: "Ronsard delivered a complex AI-driven application ahead of schedule. The code was pristine and the architecture scales effortlessly. Highly recommended!",
						},
						{
							name: "Sarah J.",
							title: "Product Manager",
							text: "Exceptional frontend skills. Ronsard took our messy wireframes and turned them into a gorgeous, fluid React web application.",
						},
						{
							name: "Michael C.",
							title: "Director of Engineering",
							text: "An absolute master of DevOps. He fully containerized our monolithic backend and reduced our deployment pipeline times significantly.",
						},
					]}
				/>
			</section>

			{/* Let's Connect */}
			<section className="w-full py-32 max-w-4xl mx-auto text-center px-4 relative mt-16">
				<div className="absolute inset-0 bg-primary/5 blur-[120px] -z-10 rounded-full pointer-events-none"></div>

				<div className="flex items-center justify-center gap-4 text-primary text-sm sm:text-base font-mono font-semibold tracking-[0.2em] uppercase mb-8">
					<div className="w-12 h-[2px] bg-primary"></div>
					<span>Let&apos;s Connect</span>
					<div className="w-12 h-[2px] bg-primary"></div>
				</div>

				<h2 className="font-heading text-5xl md:text-6xl font-bold tracking-tight mb-6">
					Ready to Get Started?
				</h2>
				<p className="font-body text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
					Let&apos;s turn your vision into digital reality together.
				</p>
				<Link
					href="/contact"
					className="inline-flex items-center justify-center gap-3 px-12 py-5 text-xl font-bold rounded-full bg-primary text-primary-foreground shadow-[0_0_40px_-10px_rgba(var(--primary),0.5)] hover:shadow-[0_0_60px_-15px_rgba(var(--primary),0.7)] hover:scale-105 active:scale-95 transition-all duration-300">
					Schedule A Call
					<Calendar className="w-5 h-5" />
				</Link>

				<div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mt-12">
					<div className="flex items-center gap-2 text-muted-foreground font-body text-sm">
						<Clock className="w-4 h-4 text-primary" />
						<span>Response within 24h</span>
					</div>
					<div className="flex items-center gap-2 text-muted-foreground font-body text-sm">
						<ShieldCheck className="w-4 h-4 text-primary" />
						<span>NDA available</span>
					</div>
					<div className="flex items-center gap-2 text-muted-foreground font-body text-sm">
						<Globe className="w-4 h-4 text-primary" />
						<span>Remote worldwide</span>
					</div>
				</div>
			</section>
		</div>
	);
};

export default HomePage;
