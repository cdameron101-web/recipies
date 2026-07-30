import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { getGitHubProjects } from "@/lib/github";
import { site } from "@/lib/site";

export default async function Home() {
  const projects = await getGitHubProjects();

  return (
    <>
      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Projects projects={projects} />

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border-t border-purple-500/20 bg-surface/40 py-24 backdrop-blur-sm"
        >
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="text-4xl font-extrabold tracking-tight sm:text-5xl"
              >
                Let&apos;s talk.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                I keep messages short and responses shorter. Reach out — I&apos;ll
                get back to you.
              </p>

              <ul className="mt-8 space-y-4" role="list">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-center gap-3 text-lg font-medium transition-colors hover:text-accent"
                  >
                    <span className="text-sm uppercase tracking-wider text-muted">
                      Email
                    </span>
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.phoneHref}
                    className="group flex items-center gap-3 text-lg font-medium transition-colors hover:text-accent"
                  >
                    <span className="text-sm uppercase tracking-wider text-muted">
                      Phone
                    </span>
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={site.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-lg font-medium transition-colors hover:text-accent"
                  >
                    <span className="text-sm uppercase tracking-wider text-muted">
                      GitHub
                    </span>
                    @{site.github.username}
                  </a>
                </li>
              </ul>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
