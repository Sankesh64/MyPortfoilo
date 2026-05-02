import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";

gsap.registerPlugin(ScrollTrigger);

const ROLES = [
  "Full Stack Developer",
  "AI / ML Engineer",
  "Spring Boot Backend",
  "Designer & Creator",
];


const SKILLS = [
  { title: "Frontend", items: ["React", "HTML", "CSS", "JavaScript", "GSAP"] },
  { title: "Backend", items: ["Spring Boot", "Node.js", "Next.js", "MongoDB", "MySQL", "Java", "Python"] },
  { title: "AI / ML", items: ["LLM Fundamentals", "Prompt Engineering", "Generative AI", "RAG Basics", "LangChain", "OpenAI API", "Hugging Face"] },
  { title: "Design", items: ["Figma", "UI / UX", "Prototyping"] },
  { title: "Tools", items: ["Git", "GitHub", "Excalidraw"] },
];

const PROJECTS = [
  {
    type: "WEB APP",
    name: "VeloRide — Vehicle Booking",
    desc: "A full-stack, production-grade vehicle booking platform with real-time ride tracking, driver video KYC, Razorpay payments, and a multi-role system (User, Driver, Admin). Inspired by real-world platforms like Uber and Ola.",
    tags: ["Next.js", "Node.js", "MongoDB", "Socket.io", "Razorpay", "Docker"],
    github: "https://github.com/Sankesh64/Vehicle-Booking",
    live: "https://vehicle-booking-ecru.vercel.app",
  },
  {
    type: "WEB APP",
    name: "Coffee Ordering Website",
    desc: "A fully responsive coffee shop website with modern design, smooth GSAP animations, and interactive coffee variety cards. Features an animated hero, about section, and product showcase.",
    tags: ["HTML", "CSS", "JavaScript", "GSAP"],
    github: "https://github.com/Sankesh64/Coffee-ordering-Website",
    live: "#",
  },
  {
    type: "WEB APP",
    name: "Headphones Website",
    desc: "A complete frontend project built with pure HTML, CSS and JavaScript — showcasing product design, responsive layouts, and interactive UI elements for a headphones brand.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Sankesh64/Headphones-Website",
    live: "#",
  },
];


function SectionTitle({ num, title }: { num: string; title: string }) {
  return (
    <header className="relative mb-12">
      <span className="pf-section-num">{num}</span>
      <div className="relative">
        <span className="text-sm tracking-[0.4em] text-[var(--arise-blue)] font-light">
          {num} /
        </span>
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-[0.1em] mt-2 split-title">
          {title.split("").map((c, i) => (
            <span key={i} className="inline-block">
              {c === " " ? "\u00a0" : c}
            </span>
          ))}
        </h2>
      </div>
    </header>
  );
}

export function Portfolio() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState("");

  // Typewriter cycling through roles
  useEffect(() => {
    const full = ROLES[roleIdx];
    let i = 0;
    let cancelled = false;
    let timeout: number;

    const type = () => {
      if (cancelled) return;
      if (i <= full.length) {
        setTyped(full.slice(0, i));
        i++;
        timeout = window.setTimeout(type, 70);
      } else {
        timeout = window.setTimeout(() => {
          if (cancelled) return;
          setRoleIdx((p) => (p + 1) % ROLES.length);
        }, 1800);
      }
    };
    type();
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [roleIdx]);

  // GSAP scroll animations
  useEffect(() => {
    if (!rootRef.current) return;
    const ctx = gsap.context(() => {
      // Hero name letter-up
      gsap.from(".hero-letter", {
        y: 80,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "power3.out",
      });
      gsap.from(".hero-social", {
        x: -40,
        opacity: 0,
        stagger: 0.1,
        delay: 0.6,
        duration: 0.7,
        ease: "power2.out",
      });
      gsap.from(".hero-cv", {
        opacity: 0,
        y: -20,
        delay: 0.8,
        duration: 0.6,
      });

      // Section titles split
      gsap.utils.toArray<HTMLElement>(".split-title").forEach((title) => {
        const letters = title.querySelectorAll("span");
        gsap.from(letters, {
          y: 50,
          opacity: 0,
          stagger: 0.03,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: title, start: "top 85%" },
        });
      });

      // Generic fade-in
      gsap.utils.toArray<HTMLElement>(".gsap-fade").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });



      // Skill tags pop
      gsap.utils.toArray<HTMLElement>(".skill-card").forEach((card) => {
        const tags = card.querySelectorAll(".pf-tag");
        gsap.from(tags, {
          scale: 0.6,
          opacity: 0,
          stagger: 0.06,
          duration: 0.4,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: card, start: "top 80%" },
        });
      });

      // Projects alt slide
      gsap.utils.toArray<HTMLElement>(".project-card").forEach((card, i) => {
        gsap.from(card, {
          x: i % 2 === 0 ? -60 : 60,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
        });
      });

      // Parallax bg blobs
      gsap.utils.toArray<HTMLElement>(".parallax-bg").forEach((el) => {
        gsap.to(el, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: { trigger: el, scrub: true },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const name = "SANKESH PAL";

  // Contact form state
  const formRef = useRef<HTMLFormElement | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formErrors, setFormErrors] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const validate = () => {
    const errors = { name: "", email: "", message: "" };
    let valid = true;
    if (!formData.name.trim()) { errors.name = "Name is required."; valid = false; }
    else if (formData.name.trim().length < 2) { errors.name = "Name must be at least 2 characters."; valid = false; }
    if (!formData.email.trim()) { errors.email = "Email is required."; valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) { errors.email = "Enter a valid email address."; valid = false; }
    if (!formData.message.trim()) { errors.message = "Message is required."; valid = false; }
    else if (formData.message.trim().length < 10) { errors.message = "Message must be at least 10 characters."; valid = false; }
    setFormErrors(errors);
    return valid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormStatus("sending");
    try {
      await emailjs.send(
        "service_l0e2qbi",      // 🔑 Replace with your EmailJS Service ID
        "template_dpvoa05",     // 🔑 Replace with your EmailJS Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: "Sankesh",
        },
        "Yz-aLgBf3WroWuPAJ"       // 🔑 Replace with your EmailJS Public Key
      );
      setFormStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <div ref={rootRef} className="bg-background text-foreground">
      {/* HERO */}
      <header className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 overflow-hidden">
        <div
          className="parallax-bg absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, #4f8ef7, transparent 70%)" }}
          aria-hidden="true"
        />
        <div
          className="parallax-bg absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-15"
          style={{ background: "radial-gradient(circle, #9b59ff, transparent 70%)" }}
          aria-hidden="true"
        />

        <a
          href="#"
          className="hero-cv absolute top-6 right-6 md:top-10 md:right-12 px-5 py-2.5 border border-[var(--arise-blue)] text-sm tracking-[0.2em] uppercase font-semibold pf-glow-link"
        >
          Download CV
        </a>

        <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold uppercase tracking-[0.05em] leading-[0.95]">
          {name.split("").map((c, i) => (
            <span key={i} className="hero-letter inline-block">
              {c === " " ? "\u00a0" : c}
            </span>
          ))}
        </h1>

        <p className="mt-8 text-lg md:text-2xl font-light text-muted-foreground h-8">
          <span className="text-foreground">{typed}</span>
          <span className="inline-block w-[2px] h-6 bg-[var(--arise-blue)] ml-1 align-middle animate-pulse" />
        </p>

        <nav aria-label="Social links" className="mt-12 flex gap-6 text-sm tracking-[0.2em] uppercase">
          <a href="https://github.com/Sankesh64" target="_blank" rel="noopener noreferrer" className="hero-social pf-glow-link">
            GitHub ↗
          </a>
          <a href="https://linkedin.com/in/sankeshpal" target="_blank" rel="noopener noreferrer" className="hero-social pf-glow-link">
            LinkedIn ↗
          </a>
          <a href="mailto:palsankesh642@gmail.com" className="hero-social pf-glow-link">
            Email ↗
          </a>
        </nav>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] text-muted-foreground uppercase">
          Scroll ↓
        </div>
      </header>

      {/* MARQUEE */}
      <div className="pf-marquee" aria-hidden="true">
        <div className="pf-marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-12 pr-12">
              <span>Full Stack Developer</span><span>·</span>
              <span>Available For Work</span><span>·</span>
              <span>Based in Mumbai</span><span>·</span>
              <span>Open To Opportunities</span><span>·</span>
              <span>AI / ML · Spring Boot · React</span><span>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="relative px-6 md:px-16 py-28 max-w-7xl mx-auto">
        <SectionTitle num="01" title="About" />
        <div className="grid md:grid-cols-2 gap-12">
          <div className="gsap-fade space-y-6 text-lg leading-[1.7] text-muted-foreground">
            <p>
              I'm <span className="text-foreground font-semibold">Sankesh Pal</span>, a full-stack
              developer based in Mumbai. I build performant web platforms, ship AI/ML features into
              production, and craft interfaces that feel like a system notification box from your
              favourite anime.
            </p>
            <p>
              I work across the stack — React on the front, Spring Boot or Node on the back, and a
              healthy obsession with clean architecture in between. When I'm not coding, I'm
              levelling up.
            </p>
          </div>
          <div className="gsap-fade flex items-center justify-center">
            <img
              src="/portfoli.png"
              alt="Sankesh Pal"
              className="w-full max-w-sm object-contain drop-shadow-[0_0_40px_rgba(79,142,247,0.3)]"
              style={{ filter: "drop-shadow(0 0 32px rgba(79,142,247,0.25))" }}
            />
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="relative px-6 md:px-16 py-28 max-w-7xl mx-auto">
        <SectionTitle num="02" title="Experience" />
        <div className="gsap-fade flex flex-col items-center justify-center py-16 text-center border border-dashed border-[rgba(79,142,247,0.2)] rounded-lg">
          <p className="text-5xl mb-6 opacity-30">⚔</p>
          <p className="text-sm tracking-[0.4em] uppercase text-[var(--arise-blue)] font-light">
            The journey begins
          </p>
          <p className="mt-3 text-muted-foreground text-sm max-w-sm">
            No experience entries yet — every S-rank hunter starts from E-rank.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="relative px-6 md:px-16 py-28 max-w-7xl mx-auto">
        <SectionTitle num="03" title="Skills" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {SKILLS.map((cat) => (
            <article key={cat.title} className="pf-card skill-card gsap-fade">
              <h3 className="text-sm tracking-[0.25em] uppercase text-[var(--arise-blue)] font-semibold">
                {cat.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {cat.items.map((s, i) => (
                  <li key={s} className="pf-tag">
                    <span className="text-[var(--arise-blue)] mr-1">0{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative px-6 md:px-16 py-28 max-w-7xl mx-auto">
        <SectionTitle num="04" title="Projects" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((p) => (
            <article
              key={p.name}
              className="project-card pf-card flex flex-col justify-between group"
              style={{ minHeight: "340px" }}
            >
              {/* Top: type label */}
              <div>
                <p className="text-xs tracking-[0.35em] uppercase text-muted-foreground/60 mb-3">
                  {p.type}
                </p>
                {/* Project name */}
                <h3 className="text-xl font-bold leading-snug mb-4 group-hover:text-[var(--arise-blue)] transition-colors duration-300">
                  {p.name}
                </h3>
                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {p.desc}
                </p>
              </div>

              {/* Bottom: tags + buttons */}
              <div className="mt-6">
                {/* Tags */}
                <ul className="flex flex-wrap gap-2 mb-6">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="px-3 py-1 text-xs rounded-full border border-[rgba(79,142,247,0.25)] text-muted-foreground tracking-wide"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                {/* Buttons */}
                <div className="flex gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 text-sm border border-[rgba(79,142,247,0.3)] rounded hover:border-[var(--arise-blue)] hover:text-[var(--arise-blue)] transition-all duration-200 tracking-wide"
                  >
                    <span>⌥</span> Code
                  </a>
                  {p.live !== "#" && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-sm border border-[rgba(79,142,247,0.3)] rounded hover:border-[var(--arise-blue)] hover:text-[var(--arise-blue)] transition-all duration-200 tracking-wide"
                    >
                      <span>↗</span> Live
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="achievements" className="relative px-6 md:px-16 py-28 max-w-7xl mx-auto">
        <SectionTitle num="05" title="Education" />
        <p className="text-muted-foreground mb-16 -mt-6 text-sm tracking-wide">
          From foundational learning to building real-world systems.
        </p>

        {/* Vertical timeline */}
        <div className="relative pl-8 md:pl-12">
          {/* The vertical line */}
          <div
            className="absolute left-0 top-2 bottom-2 w-[1px]"
            style={{ background: "linear-gradient(to bottom, var(--arise-blue), rgba(79,142,247,0.1))" }}
          />

          {/* Entry 1 — Current */}
          <div className="relative mb-10 gsap-fade">
            <span
              className="absolute -left-[5px] top-[6px] w-[9px] h-[9px] rounded-full border-2 border-[var(--arise-blue)]"
              style={{ background: "var(--arise-blue)", boxShadow: "0 0 8px var(--arise-blue)" }}
            />
            <article className="pf-card ml-8">
              <p className="text-xs tracking-[0.3em] text-[var(--arise-blue)] mb-3">2024 — Present</p>
              <h3 className="text-lg font-bold mb-1">B.E. in Information Technology</h3>
              <p className="text-sm font-semibold text-[var(--arise-blue)] mb-3">Currently Pursuing</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Pursuing my Bachelor of Engineering in Information Technology at{" "}
                <span className="text-foreground">Vasantdada Patil College of Engineering</span>,
                Sion, Mumbai. Focused on DSA, full-stack development, AI/ML fundamentals, and building
                production-grade projects while staying consistent with academics.
              </p>
            </article>
          </div>

          {/* Entry 2 — 12th */}
          <div className="relative mb-10 gsap-fade">
            <span
              className="absolute -left-[5px] top-[6px] w-[9px] h-[9px] rounded-full border-2 border-[rgba(79,142,247,0.5)]"
              style={{ background: "#0d0d0d" }}
            />
            <article className="pf-card ml-8">
              <p className="text-xs tracking-[0.3em] text-[var(--arise-blue)] mb-3">2024</p>
              <h3 className="text-lg font-bold mb-1">Higher Secondary Education (12th Grade)</h3>
              <p className="text-sm font-semibold text-[var(--arise-blue)] mb-3">
                RKT College of Science, Arts & Commerce
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Completed HSC with <span className="text-foreground">Information Technology as my bifocal subject</span>,
                which deepened my interest in programming, hardware, and software systems — and set the
                foundation for pursuing engineering.
              </p>
            </article>
          </div>

          {/* Entry 3 — 10th */}
          <div className="relative gsap-fade">
            <span
              className="absolute -left-[5px] top-[6px] w-[9px] h-[9px] rounded-full border-2 border-[rgba(79,142,247,0.5)]"
              style={{ background: "#0d0d0d" }}
            />
            <article className="pf-card ml-8">
              <p className="text-xs tracking-[0.3em] text-[var(--arise-blue)] mb-3">2022</p>
              <h3 className="text-lg font-bold mb-1">Secondary School Education (10th Grade)</h3>
              <p className="text-sm font-semibold text-[var(--arise-blue)] mb-3">
                SICES High School, Ambernath, Thane
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Completed SSC with strong academic performance. This marked the beginning of a
                curiosity-driven journey into technology and problem-solving.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative px-6 md:px-16 py-32 max-w-7xl mx-auto">
        <SectionTitle num="06" title="Contact" />

        <div className="gsap-fade mb-10 -mt-4">
          <h3 className="text-2xl md:text-3xl font-bold mb-2">Let's build something remarkable</h3>
          <p className="text-muted-foreground text-sm">
            Share your idea or just say hello. I usually reply within one business day.
          </p>
        </div>

        <div className="gsap-fade grid md:grid-cols-[1fr_300px] gap-6 items-start">

          {/* LEFT — Form */}
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="pf-card space-y-6">

            {/* Name */}
            <div>
              <label className="block text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full bg-transparent border rounded px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none transition-all duration-200 focus:border-[var(--arise-blue)]"
                style={{ borderColor: formErrors.name ? "#ff4d4f" : "rgba(79,142,247,0.25)" }}
              />
              {formErrors.name && (
                <p className="mt-1.5 text-xs text-red-400">{formErrors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-transparent border rounded px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none transition-all duration-200 focus:border-[var(--arise-blue)]"
                style={{ borderColor: formErrors.email ? "#ff4d4f" : "rgba(79,142,247,0.25)" }}
              />
              {formErrors.email && (
                <p className="mt-1.5 text-xs text-red-400">{formErrors.email}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                rows={5}
                className="w-full bg-transparent border rounded px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none resize-none transition-all duration-200 focus:border-[var(--arise-blue)]"
                style={{ borderColor: formErrors.message ? "#ff4d4f" : "rgba(79,142,247,0.25)" }}
              />
              {formErrors.message && (
                <p className="mt-1.5 text-xs text-red-400">{formErrors.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={formStatus === "sending"}
              className="w-full py-3.5 text-sm font-semibold uppercase tracking-[0.25em] rounded transition-all duration-300 disabled:opacity-60"
              style={{
                background: formStatus === "sending"
                  ? "rgba(79,142,247,0.3)"
                  : "linear-gradient(135deg, #4f8ef7, #9b59ff)",
                color: "#fff",
                boxShadow: formStatus !== "sending" ? "0 0 20px rgba(79,142,247,0.3)" : "none",
              }}
            >
              {formStatus === "sending" ? "Transmitting..." : "Send Message ➤"}
            </button>

            {/* Status messages */}
            {formStatus === "success" && (
              <p className="text-center text-sm text-green-400 tracking-wide">
                ✓ Message sent! I'll get back to you soon.
              </p>
            )}
            {formStatus === "error" && (
              <p className="text-center text-sm text-red-400 tracking-wide">
                ✕ Something went wrong. Try emailing me directly.
              </p>
            )}
          </form>

          {/* RIGHT — Info cards */}
          <div className="flex flex-col gap-4">

            {/* Email card */}
            <div className="pf-card gsap-fade">
              <p className="text-lg mb-3">✉</p>
              <p className="text-xs tracking-[0.25em] uppercase text-[var(--arise-blue)] mb-1">Email</p>
              <a
                href="mailto:palsankesh642@gmail.com"
                className="text-sm text-foreground hover:text-[var(--arise-blue)] transition-colors duration-200 break-all"
              >
                palsankesh642@gmail.com
              </a>
            </div>

            {/* Location card */}
            <div className="pf-card gsap-fade">
              <p className="text-lg mb-3">◎</p>
              <p className="text-xs tracking-[0.25em] uppercase text-[var(--arise-blue)] mb-1">Location</p>
              <p className="text-sm text-foreground">Mumbai, India</p>
            </div>

            {/* Socials card */}
            <div className="pf-card gsap-fade">
              <p className="text-xs tracking-[0.25em] uppercase text-[var(--arise-blue)] mb-4">Socials</p>
              <div className="flex flex-col gap-2">
                <a href="https://github.com/Sankesh64" target="_blank" rel="noopener noreferrer" className="text-sm pf-glow-link">
                  GitHub ↗
                </a>
                <a href="https://linkedin.com/in/sankeshpal" target="_blank" rel="noopener noreferrer" className="text-sm pf-glow-link">
                  LinkedIn ↗
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      <footer className="relative border-t border-[rgba(79,142,247,0.15)] py-8 text-center text-xs tracking-[0.3em] uppercase text-muted-foreground sl-scanlines-footer">
        <div className="sl-scanlines absolute inset-0 opacity-40" aria-hidden="true" />
        <span className="relative">© 2025 Sankesh Pal · Arise.</span>
      </footer>
    </div>
  );
}