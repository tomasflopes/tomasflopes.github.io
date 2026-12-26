import type { Metadata } from "next";
import { countClicks } from "../analytics";
import { glance, profile, projects, skills } from "../content";
import { getStories } from "../stories";
import { storyHref } from "../stories/href";
import { personJsonLd } from "../seo";
import { CopyEmail } from "./client";
import { Arrow, SiteHeader } from "./header";
import { TheLine } from "./line";
import { Hero, MotionRoot, Reveal, ScrollProgress } from "./motion";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const storySlugs = Object.fromEntries(
    (await getStories()).map((s) => [s.stationId, s.slug]),
  );

  return (
    <MotionRoot>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd }}
      />
      <ScrollProgress />
      <SiteHeader />

      <main className="wrap">
        <Hero
          meta={[profile.role]}
          lede={
            <p className="lede">
              I like <span className="hl">problems</span> more than I like
              stacks. At{" "}
              <a href="https://www.blip.pt" className="inline">
                Blip
              </a>{" "}
              I&rsquo;m a backend engineer, and on my own projects I build
              whatever the problem needs, from the database to the screen. I
              also teach first-year programming at ISEP.
            </p>
          }
          links={
            <ul className="hero-links">
              <li>
                <a href={`mailto:${profile.email}`} {...countClicks("Email")}>
                  Email me
                </a>
              </li>
              <li>
                <a href={profile.cv} download {...countClicks("CV download")}>
                  Download CV
                </a>
              </li>
              <li>
                <a href={profile.github} {...countClicks("GitHub")}>
                  GitHub <Arrow />
                </a>
              </li>
              <li>
                <a href={profile.linkedin} {...countClicks("LinkedIn")}>
                  LinkedIn <Arrow />
                </a>
              </li>
            </ul>
          }
        />

        <section className="glance" aria-label="At a glance">
          <dl>
            {glance.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  <strong>{item.title}</strong>
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          id="line"
          className="line-section"
          aria-labelledby="line-title"
        >
          <header className="line-head">
            <Reveal>
              <p className="section-label">The line</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 id="line-title" className="statement">
                Where I&rsquo;ve been, and what I{" "}
                <span className="hl">picked up</span> along the way.
              </h2>
            </Reveal>
          </header>
          <Reveal delay={0.12}>
            <TheLine stories={storySlugs} />
          </Reveal>
        </section>

        <section
          id="projects"
          className="section"
          aria-labelledby="projects-title"
        >
          <Reveal className="section-side">
            <h2 id="projects-title" className="section-label">
              Projects
            </h2>
          </Reveal>
          <div className="section-body">
            <ul className="rows">
              {projects.map((project, i) => (
                <Reveal
                  as="li"
                  key={project.name}
                  className="row"
                  delay={Math.min(i, 3) * 0.05}
                >
                  <span className="period">{project.year}</span>
                  <div className="row-main">
                    <h3>{project.name}</h3>
                    <p>{project.text}</p>
                    <p className="stack">{project.stack.join(" · ")}</p>
                    {project.image && (
                      <img
                        className="shot"
                        src={project.image.src}
                        alt={project.image.alt}
                        width={1280}
                        height={640}
                        loading="lazy"
                      />
                    )}
                  </div>
                  <div className="row-links">
                    {project.story && (
                      <a href={storyHref(project.story)} className="story-link">
                        Read the story <Arrow />
                      </a>
                    )}
                    {project.status && (
                      <span className="status">{project.status}</span>
                    )}
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        {...countClicks(`${project.name} ${link.label}`)}
                      >
                        {link.label} <Arrow />
                      </a>
                    ))}
                  </div>
                </Reveal>
              ))}
            </ul>
            <Reveal>
              <p className="aside">
                Every December I do{" "}
                <a
                  className="inline"
                  href="https://github.com/tomasflopes/aoc-2025"
                >
                  Advent of Code
                </a>{" "}
                in Python, and lately{" "}
                <a
                  className="inline"
                  href="https://github.com/tomasflopes/everybody-codes"
                >
                  Everybody Codes
                </a>{" "}
                too.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="tools" className="section" aria-labelledby="tools-title">
          <Reveal className="section-side">
            <h2 id="tools-title" className="section-label">
              Tools I use most
            </h2>
          </Reveal>
          <Reveal className="section-body">
            <dl className="skills">
              {skills.map((group) => (
                <div key={group.group}>
                  <dt>{group.group}</dt>
                  <dd>{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <Reveal>
            <p className="section-label">Next chapter</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="contact-lead">Have something in mind? Say hello.</p>
          </Reveal>
          <Reveal delay={0.16}>
            <a
              className="contact-email"
              href={`mailto:${profile.email}`}
              {...countClicks("Email")}
            >
              {profile.email}
            </a>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="contact-row">
              <CopyEmail email={profile.email} />
              <a href={profile.cv} download {...countClicks("CV download")}>
                Download CV
              </a>
              <a href={profile.github} {...countClicks("GitHub")}>
                GitHub <Arrow />
              </a>
              <a href={profile.linkedin} {...countClicks("LinkedIn")}>
                LinkedIn <Arrow />
              </a>
            </div>
          </Reveal>
          <p className="colophon">
            <span>© {new Date().getFullYear()} Tomás Lopes</span>
            <span>Built with Next.js and Motion</span>
          </p>
        </div>
      </footer>
    </MotionRoot>
  );
}
