import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ArrowDownToLine, Atom, Boxes, Container, Database, FileJson, Hexagon, Network, Workflow } from "lucide-react";
import { experience, profile, projects, stack } from "./data/portfolio";
import { Section } from "./components/Section";

const nav = { Exp: "experience", Work: "work", Stack: "stack", Contact: "contact" };
const icons = [[FileJson,"TypeScript"],[Hexagon,"Node.js"],[Atom,"React"],[Database,"PostgreSQL"],[Workflow,"RabbitMQ"],[Container,"Docker"],[Boxes,"Kubernetes"],[Network,"Python"]] as const;

function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return <header onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
    onKeyDown={e => { if (open && e.key === "Escape") { setOpen(false); button.current?.focus(); } }}>
    <div className="wrap bar"><a className="wordmark" href="/#top">ANUBHAV.</a>
      <button ref={button} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? "Close ×" : "Menu +"}</button>
      <nav id="navigation" className={open ? "open" : ""} onClick={() => setOpen(false)}>
        {Object.entries(nav).map(([name,id]) => <a key={id} href={'/#'+id}>{name}</a>)}
        <a href={profile.resume} download>Resume <ArrowDownToLine size={14}/></a>
      </nav></div></header>;
}

function Home() {
  return <>
    <section id="top" className="hero wrap">
      <div className="label identity"><span aria-hidden="true"/>Anubhav Raj Srivastava</div>
      <h1>Software Engineer<br/><em>&amp;</em> Systems Builder</h1>
      <p className="intro">Nearly four years of full-time engineering experience building distributed systems, real-time communication platforms and applied AI. From architecture and implementation to client-facing delivery.</p>
      <p className="meta">SDE II at CollaborationRoom.AI <b>·</b> India <b>·</b> Open to relocation</p>
      <div className="icons">{icons.map(([Icon,name]) => <span key={name} title={name}><Icon aria-label={name} role="img" size={22} strokeWidth={1.5}/></span>)}</div>
      <div className="actions"><a href="#work">View selected work <ArrowRight/></a><a href={profile.resume} download>Download resume <ArrowDownToLine/></a></div>
    </section>
    <Section id="principles" title="Engineering approach"><p className="lead">I enjoy understanding how systems behave under load, turning ambiguous requirements into reliable software, and helping other engineers grow.</p></Section>
    <Section id="work" title="Selected work"><span id="projects"/>{projects.map((p,i) => <article className="project" key={p.slug}><div className="label">0{i+1} / {p.category}</div><h3><a href={'/work/'+p.slug}>{p.title}</a></h3><p>{p.problem}</p><small>{p.stack}</small><a className="action" href={'/work/'+p.slug} aria-label={'Read case study — '+p.title}>Read case study <ArrowRight/></a></article>)}</Section>
    <Section id="experience" title="Experience"><span id="timeline"/>{experience.map(e => <article className="row" key={e.company}><div className="label">{e.type}</div><h3>{e.company}</h3>{e.roles.map(r => <div className="role" key={r.title}><strong>{r.title}</strong><small>{[r.start,r.end].filter(Boolean).join(" – ")}</small></div>)}{e.summary && <p>{e.summary}</p>}</article>)}</Section>
    <Section id="teaching" title="Engineering beyond the code"><span id="services"/><p className="lead">I currently work as a freelance instructor at BrightCHAMPS.</p><p>At Entri, I taught the MERN stack through project-based mentoring and interview preparation. At Testbook, I supported learners studying full-stack development.</p><div className="row"><div className="label">Education</div><h3>B.Tech in Computer Science &amp; Engineering</h3><small>SAITM / MDU University · Aug 2019 – Jul 2023</small></div></Section>
    <Section id="stack" title="Technology stack">{Object.entries(stack).map(([label,value]) => <div key={label} className="stack"><strong>{label}</strong><p>{value}</p></div>)}</Section>
    <Section id="contact" title="Get in touch"><p className="lead">Interested in building reliable systems together?</p><p>I’m open to engineering opportunities, technical collaborations and consulting conversations.</p><div className="actions"><a href={'mailto:'+profile.email}>Email me <ArrowUpRight/></a><a href={profile.linkedin}>LinkedIn <ArrowUpRight/></a><a href={profile.github}>GitHub <ArrowUpRight/></a></div><a id="resume" className="action" href={profile.resume} download>Download resume <ArrowDownToLine/></a></Section>
  </>;
}

function Study({project:p}: {project: typeof projects[number]}) {
  return <article className="study wrap"><a className="action" href="/#work">← Selected work</a><div className="label">{p.category}</div><h1>{p.title}</h1><p className="lead">{p.problem}</p><small>{p.stack}</small>
    <h2>My contribution</h2><p>{p.contribution}</p><h2>Conceptual architecture</h2><ol className="flow">{p.flow.map(stage => <li key={stage}>{stage}</li>)}</ol><p className="meta">Illustrative flow{p.slug === "realtime-collaboration" ? ". The signaling service coordinates connections. Media travels between browsers and the SFU." : "."}</p>
    <h2>Design tradeoffs</h2><p>{p.tradeoff}</p><h2>Reliability &amp; testing</h2><p>{p.reliability}</p><h2>What I took away</h2><p>{p.lesson}</p></article>;
}

export default function App() {
  const path = location.pathname.replace(/\/$/, "");
  const project = projects.find(p => path === "/work/"+p.slug);
  useEffect(() => {
    if (project) {
      document.title = project.title+" | "+profile.name;
      document.querySelector('meta[name="description"]')?.setAttribute("content",project.problem);
    }
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [project]);
  return <><a className="skip" href="#main">Skip to content</a><Header/><main id="main" tabIndex={-1}>{project ? <Study project={project}/> : path ? <div className="wrap study"><h1>Page unavailable</h1><a href="/">Return home →</a></div> : <Home/>}</main><footer className="wrap"><span>© {new Date().getFullYear()} {profile.name}</span><span>Built with care.</span></footer></>;
}
