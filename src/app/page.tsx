import ProjectCard from "@/components/ProjectCard";
import { projects, skills } from "@/data/projects";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <span className="font-semibold text-zinc-100">Tan Wai Lun</span>
          <div className="flex gap-5 text-sm text-zinc-400">
            <a href="#about" className="transition-colors hover:text-zinc-100">
              About
            </a>
            <a href="#projects" className="transition-colors hover:text-zinc-100">
              Projects
            </a>
            <a href="#skills" className="transition-colors hover:text-zinc-100">
              Skills
            </a>
            <a href="#contact" className="transition-colors hover:text-zinc-100">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        {/* Hero */}
        <section className="py-24 text-center sm:py-32">
          <p className="text-sm font-medium uppercase tracking-widest text-indigo-400">
            Flutter · Full-Stack · Supabase
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
            Hi, I&apos;m Tan Wai Lun
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-zinc-400">
            Computer Science student at TAR UMT who builds mobile and web apps
            end-to-end — Flutter front-ends, Supabase backends, and the
            occasional Java or PHP server in between.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500"
            >
              View my projects
            </a>
            <a
              href="https://github.com/wailun666"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
            >
              GitHub ↗
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-bold text-zinc-100">About</h2>
          <p className="mt-4 leading-relaxed text-zinc-400">
            I started with a static bakery website in my first semester and
            have been building ever since: a Jakarta EE e-commerce system, a
            PHP grocery store, three Flutter apps on Supabase, and a final year
            project that turns a phone camera into a reading aid. I enjoy
            shipping complete products — database schema to polished UI.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
              <h3 className="font-semibold text-zinc-100">
                Diploma in Computer Science
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                TAR UMT — 2023 to 2025
              </p>
              <p className="mt-1 text-sm font-medium text-emerald-400">
                CGPA: 3.9721 / 4.0
              </p>
              <p className="mt-2 text-sm text-zinc-500">
                Web design, programming, databases, GUI &amp; web application
                programming.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
              <h3 className="font-semibold text-zinc-100">
                Bachelor of Computer Science
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                TAR UMT — 2025 to present
              </p>
              <p className="mt-1 text-sm font-medium text-emerald-400">
                CGPA: 3.9531 / 4.0 (current)
              </p>
              <p className="mt-2 text-sm text-zinc-500">
                Collaborative development, software engineering, security —
                final year project: ReadingAid.
              </p>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-bold text-zinc-100">Projects</h2>
          <p className="mt-2 text-sm text-zinc-500">
            Mobile apps first, then web — newest and strongest work on top.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-bold text-zinc-100">Skills</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-zinc-700/60 bg-zinc-900/50 px-4 py-1.5 text-sm text-zinc-300"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 py-16 pb-28">
          <h2 className="text-2xl font-bold text-zinc-100">Contact</h2>
          <p className="mt-4 text-zinc-400">
            Open to opportunities and collaborations — reach me on any of
            these:
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="mailto:wailun.wt@gmail.com"
              className="rounded-full border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
            >
              wailun.wt@gmail.com
            </a>
            <a
              href="https://wa.me/60104052045"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
            >
              WhatsApp: 010-405 2045 ↗
            </a>
            <a
              href="https://www.linkedin.com/in/wailun-tan-32767123b/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/wailun666"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
            >
              github.com/wailun666 ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-sm text-zinc-600">
        © 2026 Tan Wai Lun
      </footer>
    </div>
  );
}
