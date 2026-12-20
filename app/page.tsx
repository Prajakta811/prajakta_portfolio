import Image from "next/image";
import type { CSSProperties } from "react";
import BackendSection from "./components/BackendSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ProjectCard from "./components/ProjectCard";
import { education, experience, liveSites, profile, skills } from "./data/profile";
import { projects } from "./data/projects";

const marqueeItems = [
  "React", "Next.js", "TypeScript", "Node.js", "Fastify", "PostgreSQL",
  "Prisma", "Redis", "BullMQ", "TanStack Query", "Tailwind CSS", "REST APIs",
];

export default function Home() {
  return (
    <>
      <div id="top" />
      <Header />

      <main>
        {/* Intro */}
        <section className="hero container">
          <div className="hero-text">
            <p className="status intro" style={{ "--d": "0s" } as CSSProperties}>
              <span className="status-dot" aria-hidden="true" />
              Full Stack Developer at Trexo Fintech
            </p>
            <h1 className="intro" style={{ "--d": "0.1s" } as CSSProperties}>
              Hi, I&apos;m Prajakta. I build fintech products, from the <em>screen</em> down to the{" "}
              <em>database</em>.
            </h1>
            <p className="lead intro" style={{ "--d": "0.25s" } as CSSProperties}>
              For the last 2 years I&apos;ve been working on banking admin panels, a payments platform
              for businesses, and a white-label product other companies sell under their own brand.
            </p>
            <div className="hero-actions intro" style={{ "--d": "0.4s" } as CSSProperties}>
              <a href="#work" className="button">
                See my work <span aria-hidden="true">→</span>
              </a>
              <a href={profile.resume} download="Prajakta-Shinde-Resume.pdf" className="button button-light">
                Download resume ↓
              </a>
            </div>
          </div>

          <div className="hero-visual intro" style={{ "--d": "0.3s" } as CSSProperties}>
            {/* little floating notifications, purely decorative */}
            <div className="float-card float-1" aria-hidden="true">
              <span className="float-icon ok">✓</span>
              <div>
                <b>Payout successful</b>
                <small>₹2,48,000 · IMPS</small>
              </div>
            </div>
            <div className="float-card float-2" aria-hidden="true">
              <span className="float-icon api">{"{}"}</span>
              <div>
                <b>GET /transactions</b>
                <small>200 OK · 84ms</small>
              </div>
            </div>
            <div className="float-card float-3" aria-hidden="true">
              <span className="float-icon hook">↗</span>
              <div>
                <b>Webhook delivered</b>
                <small>merchant notified</small>
              </div>
            </div>

            <div className="hero-shot">
              <Image
                src="/work/trexo-edge/dashboard.jpg"
                alt="Trexo Edge dashboard"
                width={1800}
                height={1037}
                priority
                sizes="(max-width: 860px) 100vw, 45vw"
              />
            </div>

            <aside className="facts" aria-label="Quick facts">
              <div>
                <span>Based in</span>
                <p>{profile.location}</p>
              </div>
              <div>
                <span>Experience</span>
                <p>2 years in fintech</p>
              </div>
              <div>
                <span>Day to day</span>
                <p>React, Next.js, Node.js, PostgreSQL</p>
              </div>
            </aside>
          </div>
        </section>

        {/* Scrolling strip of tech */}
        <div className="marquee" aria-label="Technologies I use">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {marqueeItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Projects */}
        <section id="work" className="section container reveal">
          <div className="section-head">
            <div>
              <p className="label">Projects</p>
              <h2>Selected work</h2>
            </div>
            <p>
              Four products I&apos;ve worked on at Trexo. Click any of them for screenshots and what I
              actually did.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        <BackendSection />

        {/* Live production websites */}
        <section id="live" className="section container reveal">
          <div className="section-head">
            <div>
              <p className="label">In production</p>
              <h2>Live websites</h2>
            </div>
            <p>Public sites that are live right now. Go ahead and click through.</p>
          </div>

          <div className="live-grid">
            {liveSites.map((site) => (
              <a key={site.url} href={site.url} target="_blank" rel="noopener noreferrer" className="live-card">
                <div className="live-browser">
                  <div className="live-bar" aria-hidden="true">
                    <span /><span /><span />
                    <em>{site.domain}</em>
                  </div>
                  <Image src={site.image} alt={`${site.name} homepage`} width={1440} height={900} sizes="(max-width: 860px) 100vw, 50vw" />
                </div>
                <div className="live-body">
                  <h3>
                    {site.name} <span aria-hidden="true">↗</span>
                  </h3>
                  <p>{site.text}</p>
                  <ul className="tags">
                    {site.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Experience + education */}
        <section id="experience" className="section container reveal">
          <div className="section-head">
            <div>
              <p className="label">Career</p>
              <h2>Experience</h2>
            </div>
          </div>

          {experience.map((job) => (
            <article className="job-card" key={job.company}>
              <div className="job-top">
                <span className="job-logo" aria-hidden="true">T</span>
                <div>
                  <h3>{job.role}</h3>
                  <p>
                    {job.company} · {job.place}
                  </p>
                </div>
                <span className="badge">Current</span>
              </div>
              <ul className="job-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}

          <h3 className="subhead">Education</h3>
          <div className="edu-grid">
            {education.map((item) => (
              <article className="edu-card" key={item.school}>
                <span aria-hidden="true">🎓</span>
                <div>
                  <h4>{item.school}</h4>
                  <p>{item.course}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="section container reveal">
          <div className="section-head">
            <div>
              <p className="label">Toolbox</p>
              <h2>What I work with</h2>
            </div>
          </div>
          <div className="skills">
            {skills.map((row) => (
              <div className="skill-card" key={row.group}>
                <h3>{row.group}</h3>
                <ul className="tags">
                  {row.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="section container about reveal">
          <div>
            <p className="label">About</p>
            <h2>A bit about me</h2>
            <blockquote>
              &ldquo;When a payment shows the wrong status, I want to know <em>exactly</em> why.&rdquo;
            </blockquote>
          </div>
          <div className="about-text">
            <p>
              I studied engineering at K.B.P. College in Satara, and later joined Masai School&apos;s
              full-time web development program. That&apos;s where I properly started building things,
              and I haven&apos;t stopped since.
            </p>
            <p>
              I joined Trexo to work on the frontend. Fintech pulled me further in than I expected: to
              understand why a payment shows the wrong status, you have to follow it through the API,
              the queue, the bank callback and the database. These days I&apos;m as likely to be writing
              a Fastify route or a SQL query as a React component.
            </p>
            <p>
              I like screens that tell people exactly what&apos;s going on, and code the next person can
              read without asking me. I&apos;m now looking to grow further as a full stack developer,
              especially in system design and backend work.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="contact container reveal">
          <p className="label">Contact</p>
          <h2>Let&apos;s talk.</h2>
          <p>
            Hiring, working on something interesting, or just want to say hello? Email is the best way
            to reach me.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email} ↗
          </a>

          <ul className="contact-links">
            <li>
              <span>Phone</span>
              <a href={profile.phoneLink}>{profile.phone}</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                {profile.linkedinHandle}
              </a>
            </li>
            <li>
              <span>GitHub</span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                {profile.githubHandle}
              </a>
            </li>
            <li>
              <span>Resume</span>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                View PDF
              </a>
            </li>
          </ul>
        </section>
      </main>

      <Footer />
    </>
  );
}
