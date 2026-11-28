import { history, profile, projects } from '../data/profile.ts';

const disciplines = ['All', 'Hardware', 'AI', 'Research'] as const;

function ProjectFilters() {
  return (
    <fieldset class="filters">
      <legend class="visually-hidden">Filter projects by discipline</legend>
      {disciplines.map((discipline) => {
        const id = `filter-${discipline.toLowerCase()}`;
        const count =
          discipline === 'All'
            ? projects.length
            : projects.filter((p) => p.category === discipline).length;
        return (
          <>
            <input
              class="visually-hidden"
              type="radio"
              name="discipline"
              id={id}
              checked={discipline === 'All'}
              aria-describedby={`${id}-count`}
            />
            <label class="filter-label" for={id}>
              {discipline}
            </label>
            <span class="result-count" id={`${id}-count`}>
              {count} {count === 1 ? 'project' : 'projects'}
            </span>
          </>
        );
      })}
    </fieldset>
  );
}

function SelectedProjects() {
  return (
    <section id="projects">
      <div class="section-top">
        <h2>Selected projects</h2>
        <p>Products, hackathon projects, and research.</p>
      </div>
      <ProjectFilters />
      <div class="project-grid">
        {projects.map((project) => (
          <article data-group={project.category}>
            <p class="project-stage">{project.stage}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <details>
              <summary>
                Details <span aria-hidden="true">+</span>
              </summary>
              <p>{project.detail}</p>
              {project.href && <a href={project.href}>View source ↗</a>}
            </details>
            <div class="tags">
              {project.tags.map((tag) => (
                <span>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div class="lab">
      <header>
        <a class="logo" href="/" aria-label="Amrit Rathie home">
          AR
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path
                d="M6 18 18 6M6 6h12v12"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="square"
                stroke-linejoin="miter"
              />
            </svg>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main">
        <section class="intro">
          <div>
            <p class="label">SOFTWARE / HARDWARE / RESEARCH</p>
            <h1>{profile.name}</h1>
            <p class="bio">{profile.intro}</p>
            <a class="text-link" href="#projects">
              Selected projects ↓
            </a>
          </div>
          <aside class="current" aria-label="Current roles">
            <p class="label">CURRENT WORK</p>
            <p>
              <strong>Fidelity Investments</strong>
              <span>Full-Stack Software Engineer</span>
            </p>
            <p>
              <strong>POWERPERCEPT</strong>
              <span>Founder &amp; CTO</span>
            </p>
          </aside>
        </section>
        <SelectedProjects />
        <section id="about" class="profile">
          <div>
            <h2>About</h2>
            <p>{profile.about}</p>
            <p>{profile.community}</p>
            <a class="text-link" href={profile.linkedin}>
              LinkedIn ↗
            </a>
          </div>
          <aside>
            <h2>Education &amp; experience</h2>
            <ol>
              {history.map((item) => (
                <li>
                  <span class="date">{item.date}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </aside>
        </section>
        <section id="contact" class="contact">
          <h2>Contact</h2>
          <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>
        </section>
      </main>
      <footer>
        <span>
          © {new Date().getUTCFullYear()} {profile.name}
        </span>
        <div>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
