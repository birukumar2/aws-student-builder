import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, BookOpen, Menu, X } from 'lucide-react';
import { PointerEffects } from '@/components/ui/pointer-effects';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import logo from '@/assets/logo/aws_logo.jpeg';

const learningStats = [
  ['0+', 'STUDENTS REACHED'],
  ['0+', 'EVENTS'],
  ['0+', 'PROJECTS'],
  ['6', 'COMMUNITY MEMBERS'],
];

function LearningPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell learning-site">
      <ScrollProgress />
      <PointerEffects />
      <div className="announcement"><span>/// AWS SBG GEC BUXAR ///</span><b>LEARN · BUILD · COLLABORATE · GROW</b><a href="/#community">JOIN THE COMMUNITY <ArrowUpRight size={14} /></a></div>
      <header className="navbar">
        <a className="brand" href="/"><img src={logo} alt="AWS SBG GEC Buxar logo" /><span>AWS SBG <i>·</i> GEC BUXAR</span></a>
        <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="/#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
          <a href="/#events" onClick={() => setMenuOpen(false)}>EVENTS</a>
          <a href="/#team" onClick={() => setMenuOpen(false)}>TEAM</a>
          <a href="/learning.html" onClick={() => setMenuOpen(false)}>LEARNING</a>
          <a href="/volunteer.html" onClick={() => setMenuOpen(false)}>VOLUNTEER</a>
        </nav>
      </header>

      <main>
        <section className="learning-page-hero section-pad section-dark">
          <div className="learning-page-label">07 / LEARNING</div>
          <h1>YOUR NEXT<br /><em>CHAPTER<span>_</span></em></h1>
          <p>We’re preparing a hands-on learning space for the next generation of builders.</p>
          <div className="learning-page-coming">
            <div><BookOpen size={30} /><span>LEARNING HUB · IN PROGRESS</span></div>
            <h2>COMING SOON.</h2>
            <p>Learning paths, practical guides and community resources are on the way.</p>
          </div>
          <a className="learning-back-link" href="/"><ArrowLeft size={15} /> BACK TO THE COMMUNITY</a>
        </section>

        <section className="stats section-navy learning-page-stats">
          <div className="stats-inner">{learningStats.map(([value, label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        </section>
      </main>

      <footer className="footer"><div className="footer-bottom"><span>© 2026 AWS SBG GEC BUXAR</span><a href="/volunteer.html">VOLUNTEER WITH US <ArrowUpRight size={13} /></a></div></footer>
    </div>
  );
}

export default LearningPage;
