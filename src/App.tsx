import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import ExperienceCard from './components/ExperienceCard';
import ProjectCard from './components/ProjectCard';
import ProductCard from './components/ProductCard';
import Section from './components/Section';
import Footer from './components/Footer';
import { ExperienceCardProps, ProductCardProps, ProjectCardProps } from './types';

const experiences: ExperienceCardProps[] = [
  {
    title: 'Back-end Developer',
    company: 'Curnectgate',
    period: 'Nov 2025 – Present',
    bullets: [
      'Build and test an estate-management platform using React, Flutter, and Laravel.',
      'Lead end-to-end testing and release quality assurance.',
    ],
    link: 'https://curnectgate.com/',
  },
  {
    title: 'Back-end Developer',
    company: 'Mode3 Technologies',
    period: 'Sept 2025 – Jul 2026',
    bullets: [
      'Led backend development for a core-banking application covering loan issuance, disbursement, tracking, and customer data.',
      'Designed Go (Gin) and PostgreSQL data flows, and optimised queries on large datasets so that API responses remain below 200 ms.',
    ],
  },
  {
    title: 'Full-stack Developer',
    company: 'FiYiFit',
    period: 'Jan 2025 – Present',
    bullets: [
      'Lead backend development for FiYiFit, a gym-management platform built with Go (Gin), PostgreSQL, Docker, and WebSocket.',
      'Responsible for member subscriptions, class scheduling, real-time notifications, and the modular API design for future mobile clients.',
    ],
    link: 'https://fiyifit-admin-fe.vercel.app/',
  },
  {
    title: 'Back-end Developer / Technical Writer',
    company: 'Zenolynk',
    period: 'Aug 2024 – Jul 2025',
    bullets: [
      'Built REST APIs for ride-hailing and carpooling products using Node.js, TypeScript, and MongoDB.',
      'Documented application workflows, technical processes, and system architecture for engineering and support teams.',
    ],
    link: 'https://apps.apple.com/ng/app/zeno-affordable-ride/id6746136829',
  },
  {
    title: 'Instructor',
    company: 'SQI College of ICT',
    period: 'May 2023 – Aug 2024',
    bullets: [
      'Taught more than 100 students web development across JavaScript, Node.js, C#, and ASP.NET Core.',
      'Designed practical workshops and assessed student work, improving skill-development outcomes by 70%.',
    ],
  },
  {
    title: 'Front-end Developer (Contract)',
    company: 'WootLab',
    period: 'Nov 2023 – Jan 2024',
    bullets: [
      'Built responsive React interfaces for a utility app in a cross-functional remote team.',
      'Maintained a 95% code-quality standard through testing, debugging, and interface reviews.',
    ],
  },
];

const products: ProductCardProps[] = [
  {
    name: 'FiYiFit',
    company: 'Kurio Labs',
    tagline: 'Gym management and access control for Nigerian gyms.',
    description:
      'It is a multi-surface platform for single gyms and multi-branch networks, comprising a member mobile app, an admin dashboard, a trainer portal, and a platform console. The platform handles membership plans and OPay payments, QR check-in, classes, inventory, communities, and a website builder. It also integrates RFID, Bluetooth, and fingerprint access hardware at the gym entrance.',
    image: '/work/fiyifit.webp',
    imageAlt: 'FiYiFit landing page with the headline Run your gym without the paperwork',
    status: 'Live',
    metrics: [
      { value: '8', label: 'Go services' },
      { value: '~140k', label: 'Go LOC' },
      { value: '90', label: 'Go test files' },
      { value: '110', label: 'mobile screens' },
    ],
    technologies: ['Go', 'Gin', 'PostgreSQL', 'Redis', 'Next.js', 'React Native', 'OPay'],
    link: 'https://fiyifit-admin-fe.vercel.app/',
    linkLabel: 'Visit FiYiFit',
  },
  {
    name: 'Tickus',
    company: 'Kurio Labs',
    tagline: 'Event ticketing with a gate that works offline.',
    description:
      'It is a standalone ticketing platform for Nigerian organisers. The platform provides OPay checkout, one signed QR pass per attendee, and KYC-gated withdrawals. Its browser-based gate verifies Ed25519-signed manifests while offline and reconciles scans exactly once when the network returns.',
    image: '/work/tickus.webp',
    imageAlt: 'Tickus landing page with the headline Sell tickets and scan people in even when the network dies',
    status: 'Live',
    metrics: [
      { value: '~106k', label: 'Go LOC' },
      { value: '47', label: 'database tables' },
      { value: '168', label: 'Go test files' },
      { value: '759', label: 'front-end tests' },
    ],
    technologies: ['Go', 'Gin', 'PostgreSQL', 'Next.js', 'PWA', 'OPay', 'Ed25519'],
    link: 'https://tickus.ng/',
    linkLabel: 'Visit Tickus',
  },
  {
    name: 'Univa',
    company: 'Kurio Labs',
    tagline: 'A student platform for courses, campus life, and payments.',
    description:
      'Univa brings courses, timetables, lecture attendance, study materials, past questions, exam preparation, a student marketplace, campus payments, and welfare services into one app. The React Native client is supported by a NestJS backend with location and face verification for attendance, escrow-backed marketplace payments, and institution-scoped academic data.',
    image: '/work/univa.webp',
    imageAlt: 'Univa landing page with the headline Everything a Student Needs',
    status: 'Live',
    metrics: [
      { value: '126', label: 'app screens' },
      { value: '34', label: 'backend modules' },
      { value: '45', label: 'migrations' },
      { value: 'iOS + Android', label: 'platforms' },
    ],
    technologies: ['React Native', 'NestJS', 'PostgreSQL', 'Redis', 'UnivaPay', 'TypeScript'],
    link: 'https://univa.univapay.org/',
    linkLabel: 'Visit Univa',
  },
];

const projects: ProjectCardProps[] = [
  {
    title: 'Chidori',
    role: 'Back-end Developer',
    period: 'Jan 2025 – Apr 2025',
    description:
      'Backend APIs for a logistics and delivery platform, covering real-time package tracking, delivery assignment, and driver management.',
    impact: 'Real-time tracking and dispatch implemented with PostgreSQL and WebSocket.',
    link: 'https://apps.apple.com/app/chidori-package-delivery/id6747782664',
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'WebSocket'],
  },
  {
    title: 'Collab-edit',
    role: 'Full-stack Developer',
    period: 'Jul 2025 – Present',
    description:
      'A collaborative code editor with low-latency synchronisation, a Go (Gin) backend, and a Next.js interface.',
    impact: 'Real-time multi-user editing supported by WebSocket and PostgreSQL.',
    link: 'https://collab-edit-xi.vercel.app/',
    technologies: ['Go', 'Gin', 'PostgreSQL', 'WebSocket', 'Next.js'],
  },
  {
    title: 'Flurrypay',
    role: 'Back-end Developer',
    period: 'Mar 2024 – Dec 2024',
    description:
      'Fintech APIs supporting fiat and cryptocurrency transactions, KYC flows, and role-based access control.',
    impact: 'Payment and identity flows designed for production rollouts with high availability.',
    link: 'https://flurrypay.io/',
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'Express.js'],
  },
  {
    title: 'Cedar AI',
    role: 'Back-end Developer',
    period: 'Aug 2024 – Jan 2025',
    description:
      'APIs and analytics for an AI-driven education platform, including adaptive-learning modules and content delivery.',
    impact: 'Processed more than one million data points per day; Redis caching reduced API latency by 40%.',
    link: 'testing',
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'LSACA',
    role: 'Back-end Developer',
    period: 'Apr 2025 – Jun 2025',
    description:
      'APIs and analytics for the Lagos State AIDS Control Agency, covering awareness content, test-centre data, and case reporting.',
    impact: 'Public-health data handled with role-based access and auditable API design.',
    link: 'https://uat-lasaca.mydeslynkpartners.com/',
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'Express.js'],
  },
];

const skillGroups = [
  {
    title: 'Languages',
    items: ['Go', 'TypeScript', 'JavaScript', 'Python', 'SQL', 'C#'],
  },
  {
    title: 'Backend',
    items: ['Gin', 'NestJS', 'Node.js', 'Express.js', 'Next.js', 'React Native'],
  },
  {
    title: 'Data and AI',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'ChemBERTa', 'Molecular property prediction'],
  },
  {
    title: 'Scientific',
    items: ['Computational chemistry', 'Scientific writing', 'LaTeX', 'Experimental design'],
  },
  {
    title: 'Tools',
    items: ['Docker', 'AWS', 'Git', 'GitHub', 'Linux', 'Jest'],
  },
  {
    title: 'Practices',
    items: ['System design', 'Code review', 'Technical writing', 'CI/CD'],
  },
];

const education = [
  {
    degree: 'MS Information Technology (AI)',
    school: 'Miva Open University',
    period: 'In progress',
    note: 'Dissertation: GenMol, an AI-driven virtual molecular experimentation platform.',
  },
  {
    degree: 'B.Sc Chemistry (Second Class Upper)',
    school: 'Olabisi Onabanjo University',
    period: 'Graduated',
    note: 'Analytical, organic, and physical chemistry foundation; laboratory and research coursework.',
  },
  {
    degree: 'Professional Certificate in Software Engineering',
    school: 'SQI College of ICT',
    period: 'Completed',
    note: 'Applied software engineering, backend development, and project work.',
  },
  {
    degree: 'Cisco DevNet Associate',
    school: 'Cisco Networking Academy',
    period: 'Certified',
    note: 'Networking, APIs, and software-development fundamentals.',
  },
];

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />

      <main>
        <Section id="about" number="01" title="About">
          <div className="grid gap-8 md:grid-cols-[0.34fr_0.66fr] md:gap-10">
            <p className="max-w-xs text-sm leading-6 text-quiet">
              Four years of production engineering, with a chemistry background and a current
              focus on AI evaluation and scientific software.
            </p>
            <div className="max-w-2xl space-y-4 text-sm leading-7 text-quiet">
              <p>
                I am a backend engineer with four years of experience in the design and deployment
                of production systems. My work has focused on APIs built with Go, Node.js/TypeScript,
                PostgreSQL, and Redis for organisations in fintech, logistics, and education. I have
                led backend development for a core-banking application, built payment and identity
                flows, and worked on query performance to bring API response times below 200 ms.
              </p>
              <p>
                I work at Kurio Labs, my startup, where I design and build FiYiFit, Tickus, and
                Univa. I also hold a B.Sc in Chemistry (Second Class Upper) from Olabisi Onabanjo
                University and am currently pursuing an MS in Information Technology with an AI
                specialisation at Miva Open University. My dissertation project, GenMol, is an
                AI-driven virtual molecular experimentation platform for early-stage drug discovery.
              </p>
              <p>
                The combination is deliberate. I can build the system, and I can also assess whether
                the scientific claims it produces are sound.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 border-t border-line pt-5 md:grid-cols-[0.34fr_0.66fr] md:gap-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-quiet">
              Current availability
            </p>
            <p className="max-w-2xl text-sm leading-6 text-ink">
              Part-time remote work in AI evaluation, scientific coding, or backend engineering.
              I am based in Ibadan, Nigeria (UTC+1), and can commit at least seven hours per week.
            </p>
          </div>
        </Section>

        <Section id="products" number="02" title="Products">
          <p className="max-w-2xl text-sm leading-6 text-quiet">
            Platforms developed by my startup,{' '}
            <a
              href="https://kuriolabsltd.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              Kurio Labs
            </a>
            .
          </p>

          <div className="mt-8">
            {products.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              In development
            </p>
            <h3 className="mt-2 text-2xl text-ink">FiYiFitBiz</h3>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-quiet">
              Kurio Labs
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-quiet">
              A multi-tenant toolkit for Nigerian small businesses, covering contacts and customer
              records, WhatsApp, SMS, and email campaigns, a shared team inbox, prepaid message
              credits, and a website builder. The service shell, organisation model, migrations, and
              organisation-scoped authentication are in place. The domain modules are currently in
              development.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase leading-5 tracking-[0.08em] text-quiet">
              Go · Gin · PostgreSQL · Redis · Next.js · WhatsApp
            </p>
          </div>
        </Section>

        <Section id="experience" number="03" title="Experience">
          <div>
            {experiences.map((experience) => (
              <ExperienceCard key={`${experience.company}-${experience.period}`} {...experience} />
            ))}
          </div>
        </Section>

        <Section id="research" number="04" title="Research">
          <div className="grid gap-8 md:grid-cols-[0.34fr_0.66fr] md:gap-10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                MS IT (AI) dissertation
              </p>
              <h3 className="mt-2 text-2xl text-ink">GenMol</h3>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-quiet">
                In progress
              </p>
            </div>

            <div className="max-w-2xl">
              <p className="text-sm leading-7 text-quiet">
                Wet-lab screening is expensive and slow, particularly for students and small
                laboratories. GenMol is a web-based platform that allows researchers to design,
                predict, rank, and inspect drug-like molecules computationally before committing to
                a bench experiment.
              </p>

              <ul className="mt-5 grid gap-3 text-sm leading-6 text-quiet sm:grid-cols-2">
                <li><span className="text-ink">Property prediction.</span> Fine-tuned molecular models for solubility and toxicity signals.</li>
                <li><span className="text-ink">Generative design.</span> Proposing drug-like candidates against a target profile.</li>
                <li><span className="text-ink">Docking and ranking.</span> Scoring binding affinity and prioritising candidates for review.</li>
                <li><span className="text-ink">Evaluation.</span> Benchmarking against known actives and checking for leakage.</li>
              </ul>

              <p className="mt-5 text-sm leading-6 text-quiet">
                A model can produce a synthesis route that appears plausible but fails in the flask.
                The evaluation of such output requires both software judgement and chemistry
                judgement, which is the combination this work is intended to develop.
              </p>

              <a
                href="mailto:ogunbaja24@gmail.com?subject=GenMol%20research"
                className="mt-5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
              >
                Discuss GenMol <ArrowUpRight size={11} />
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 border-t border-line pt-5 md:grid-cols-[0.34fr_0.66fr] md:gap-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-quiet">
              Project notes
            </p>
            <ul className="max-w-2xl list-disc space-y-1.5 pl-4 text-sm leading-6 text-quiet marker:text-line">
              <li>How easily molecular benchmarks leak and inflate results.</li>
              <li>Why reproducibility is a software problem, not only a science problem.</li>
              <li>How to write evaluation rubrics that reward evidence over confidence.</li>
            </ul>
          </div>
        </Section>

        <Section id="projects" number="05" title="Projects">
          <div>
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
          <p className="mt-4 text-sm text-quiet">
            More code and writing on{' '}
            <a
              href="https://github.com/nobelium24"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              GitHub
            </a>{' '}
            and{' '}
            <a
              href="https://medium.com/@nobelium24"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              Medium
            </a>
            .
          </p>
        </Section>

        <Section id="skills" number="06" title="Skills">
          <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.title} className="border-t border-line pt-3">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-quiet">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink">{group.items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" number="07" title="Education">
          <ul>
            {education.map((item) => (
              <li
                key={item.degree}
                className="grid gap-2 border-t border-line py-4 md:grid-cols-[0.34fr_0.66fr] md:gap-10"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-quiet">
                  {item.period}
                </p>
                <div>
                  <p className="text-sm font-medium text-ink">{item.degree}</p>
                  <p className="mt-0.5 text-sm text-quiet">{item.school}</p>
                  <p className="mt-1 text-sm leading-6 text-quiet">{item.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" number="08" title="Contact">
          <div className="max-w-3xl">
            <p className="text-2xl leading-snug text-ink sm:text-3xl">
              Available for part-time remote work in AI evaluation, scientific coding, and backend
              engineering.
            </p>
            <a
              href="mailto:ogunbaja24@gmail.com"
              className="mt-5 inline-block font-serif text-2xl text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent sm:text-3xl"
            >
              ogunbaja24@gmail.com
            </a>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em]">
              {[
                ['GitHub', 'https://github.com/nobelium24'],
                ['LinkedIn', 'https://www.linkedin.com/in/ogunba-joseph-2a2265195/'],
                ['Medium', 'https://medium.com/@nobelium24'],
                ['CV', '/Joseph_Ogunba_CV.pdf'],
                ['Backend CV', '/Joseph_Ogunba_CV_backend.pdf'],
                ['Full CV', '/Joseph_Ogunba_CV_full.pdf'],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
