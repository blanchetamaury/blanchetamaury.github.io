import './App.css';

type ProjectCategory = 'personal' | 'post-cc' | 'cc';

type Project = {
    id: number;
    name: string;
    description: string;
    url: string;
    language: string;
    stars: number;
    commits: number;
    lines: number;
    category: ProjectCategory;
};

// Add or update projects here. Nothing is fetched from GitHub at runtime.
const projects: Project[] = [
    {
        id: 1,
        name: 'Music Room',
        description: 'Is an alternative for a basic music stream (Deezer, Spotify) and use this API.',
        url: 'https://github.com/blanchetamaury/Music-Room',
        language: 'Expo, React and Typescrypt',
        stars: 0,
        commits: 80,
        lines: 197387,
        category: 'post-cc',
    },
	{
        id: 2,
        name: 'Inception',
        description: 'system administration project focused on containerization with Docker. It involves building a small infrastructure composed of multiple services, each running in its own dedicated container, including NGINX, WordPress, and MariaDB.',
        url: 'https://github.com/blanchetamaury/inception',
        language: 'Docker And Docker-Compose',
        stars: 0,
        commits: 14,
        lines: 6295,
        category: 'cc',
    },
	{
        id: 3,
        name: 'Web Serv',
        description: 'The most powerful web server but in the “still runs on Windows 98” category.',
        url: 'https://github.com/godetremy/webserv',
        language: 'C++',
        stars: 0,
        commits: 93,
        lines: 3852,
        category: 'cc',
    },
    {
        id: 4,
        name: 'Ft_ping',
        description: 'We need to reproduce the behavior of the ping command.',
        url: 'https://github.com/blanchetamaury/ft_ping',
        language: 'C',
        stars: 0,
        commits: 12,
        lines: 1163,
        category: 'post-cc',
    },
	{
        id: 5,
        name: 'Libpy',
        description: 'It is a basic library in Python',
        url: 'https://github.com/blanchetamaury/libpy',
        language: 'Python',
        stars: 0,
        commits: 10,
        lines: 717,
        category: 'personal',
    },
	{
        id: 6,
        name: 'WinDraw App',
        description: 'It a application for drawing to the window, the application help to explain work.',
        url: 'https://github.com/blanchetamaury/WinDraw_app',
        language: 'Python',
        stars: 1,
        commits: 7,
        lines: 193,
        category: 'personal',
    },
    {
        id: 7,
        name: 'Portfolio',
        description: 'This portfolio: a static showcase of systems work, experiments and open source.',
        url: 'https://github.com/blanchetamaury/blanchetamaury.github.io',
        language: 'TypeScript, React and Vite',
        stars: 0,
        commits: 2,
        lines: 1456,
        category: 'personal',
    },
    {
        id: 8,
        name: 'minishell',
        description: 'A small Unix shell focused on processes, pipes, redirections and signals.',
        url: 'https://github.com/blanchetamaury/minishell',
        language: 'C',
        stars: 1,
        commits: 12,
        lines: 2210,
        category: 'cc',
    },
    {
        id: 9,
        name: 'so long',
        description: 'A compact 2D game engine and map parser built with the MiniLibX.',
        url: 'https://github.com/blanchetamaury/so_long',
        language: 'C',
        stars: 1,
        commits: 5,
        lines: 13248,
        category: 'cc',
    },
	{
        id: 10,
        name: 'Cub3D',
        description: 'A compact 3D game engine and map parser built with the MacrolibX.',
        url: 'https://github.com/blanchetamaury/Cub3d',
        language: 'C',
        stars: 1,
        commits: 170,
        lines: 5224,
        category: 'cc',
    },
];

const categories: { id: ProjectCategory; number: string; label: string; title: string }[] = [
    { id: 'personal', number: '02.1', label: 'Personal projects', title: 'Built on my own time.' },
    { id: 'post-cc', number: '02.2', label: 'Post Common Core', title: 'Beyond the curriculum.' },
    { id: 'cc', number: '02.3', label: '42 Common Core', title: 'The foundations.' },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
    return (
        <a className="project-card" href={project.url} target="_blank" rel="noreferrer">
            <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
            <div className="project-info">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-meta">
                    <span>{project.language}</span>
                    <span>★ {project.stars}</span>
                    <span>⌘ {project.commits} commits</span>
                    <span>↕ {project.lines} lines</span>
                </div>
            </div>
            <span className="project-arrow">↗</span>
        </a>
    );
}

function App() {
    return (
        <main>
            <header className="topbar">
                <a className="wordmark" href="#top">
                    AB<span>.</span>
                </a>
                <nav aria-label="Main navigation">
                    <a href="#about">About</a>
                    <a href="#projects">Projects</a>
                    <a href="https://github.com/blanchetamaury" target="_blank" rel="noreferrer">
                        GitHub ↗
                    </a>
                </nav>
            </header>

            <section className="hero-section" id="top">
                <div className="hero-copy">
                    <p className="eyebrow">
                        <span className="status-dot" /> Available for meaningful problems
                    </p>
                    <h1>
                        Amaury
                        <br />
                        <em>Blanchet</em>
                    </h1>
                    <p className="hero-intro">
                        Software engineering student at 42, building reliable systems from the kernel to the cloud.
                    </p>
                    <div className="hero-actions">
                        <a className="button button-dark" href="#projects">
                            Explore my work <span>↓</span>
                        </a>
                        <a
                            className="text-link"
                            href="https://www.linkedin.com/in/amaury-blanchet/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            LinkedIn ↗
                        </a>
                    </div>
                </div>
                <div className="scene" aria-label="Animated abstract 3D object" role="img">
                    <div className="orbit orbit-one" />
                    <div className="orbit orbit-two" />
                    <div className="object">
                        <div className="object-face face-front" />
                        <div className="object-face face-back" />
                        <div className="object-face face-right" />
                        <div className="object-face face-left" />
                        <div className="object-face face-top" />
                        <div className="object-face face-bottom" />
                    </div>
                    <span className="scene-label label-top">systems / 01</span>
                    <span className="scene-label label-bottom">42° 10' 02" N</span>
                </div>
                <div className="scroll-note">
                    Scroll to investigate <span>↓</span>
                </div>
            </section>

            <section className="about-section section-grid" id="about">
                <div className="section-kicker">
                    <span>01</span>
                    <span>Profile</span>
                </div>
                <div className="about-content">
                    <p className="display-copy">
                        From low-level systems
                        <br />
                        to <em>reliable platforms.</em>
                    </p>
                    <div className="about-details">
                        <p>
                            I am Amaury, a software engineering student at 42 Angoulême. C taught me how computers
                            actually work: memory, processes, syscalls and networks. Today, I use that foundation to
                            automate, containerize and ship software reliably.
                        </p>
                        <div className="fact-list">
                            <span>Based in</span>
                            <strong>Angoulême, France</strong>
                            <span>Focus</span>
                            <strong>DevOps · Backend · Systems</strong>
                            <span>Currently</span>
                            <strong>Building my next challenge</strong>
                        </div>
                    </div>
                </div>
            </section>

            <section className="projects-section" id="projects">
                {/* En-tête : garde la grille 25/75 et les paddings du reste de la page */}
                <div className="section-grid projects-head">
                    <div className="section-kicker">
                        <span>02</span>
                        <span>Selected work</span>
                    </div>
                    <div className="projects-content">
                        <div className="section-heading">
                            <p className="display-copy">
                                Open source,
                                <br />
                                <em>open mind.</em>
                            </p>
                            <a
                                className="text-link"
                                href="https://github.com/blanchetamaury?tab=repositories"
                                target="_blank"
                                rel="noreferrer"
                            >
                                See all repositories ↗
                            </a>
                        </div>
                    </div>
                </div>

                {/* Catégories : titres alignés, carrousels pleine largeur */}
                <div className="category-list">
                    {categories.map((category) => {
                        const categoryProjects = projects.filter((project) => project.category === category.id);
                        return (
                            <section className="project-category" key={category.id}>
                                <div className="category-heading">
                                    <div>
                                        <span>{category.number}</span>
                                        <h2>{category.label}</h2>
                                    </div>
                                    <p>{category.title}</p>
                                </div>

                                {categoryProjects.length > 0 ? (
                                    <div
                                        className="project-list"
                                        tabIndex={0}
                                        role="region"
                                        aria-label={`${category.label} projects`}
                                    >
                                        {categoryProjects.map((project, index) => (
                                            <ProjectCard key={project.id} project={project} index={index} />
                                        ))}
                                    </div>
                                ) : (
                                    <p className="empty-category">Projects coming soon.</p>
                                )}
                            </section>
                        );
                    })}
                </div>
            </section>

            <section className="closing-section">
                <p className="eyebrow">03 / Keep in touch</p>
                <p className="closing-copy">
                    Have a problem
                    <br />
                    worth <em>solving?</em>
                </p>
                <a className="button button-accent" href="mailto:amaury.blanchet.pro@gmail.com">
                    Let's talk <span>↗</span>
                </a>
            </section>
        </main>
    );
}

export default App;