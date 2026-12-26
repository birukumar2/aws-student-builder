import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  HeartHandshake,
  Menu,
  MessageCircle,
  Megaphone,
  Users,
  X,
} from 'lucide-react';
import logo from '@/assets/logo/aws_logo.jpeg';
import vaishnaviSinhaPhoto from '@/assets/team/vaishnavi-sinha.jpg';
import { PointerEffects } from '@/components/ui/pointer-effects';

const whatsappUrl = 'https://chat.whatsapp.com/Ku8BAWKIpWuHsR4bcQ4uXY';

const volunteerRoles = [
  {
    number: '01',
    title: 'EVENT SUPPORT',
    description: 'Help welcome participants, coordinate activities and make each community event run smoothly.',
    icon: Users,
  },
  {
    number: '02',
    title: 'CONTENT & CREATIVE',
    description: 'Capture moments, create stories and help share what the community is building.',
    icon: Megaphone,
  },
  {
    number: '03',
    title: 'TECH & LEARNING',
    description: 'Support hands-on sessions, share what you know and help fellow builders get started.',
    icon: Code2,
  },
];

function VolunteerPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell volunteer-site">
      <PointerEffects />
      <div className="announcement"><span>/// AWS SBG GEC BUXAR ///</span><b>LEARN · BUILD · COLLABORATE · GROW</b><a href={whatsappUrl} target="_blank" rel="noreferrer">JOIN THE COMMUNITY <ArrowUpRight size={14} /></a></div>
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
        <section className="volunteer-hero section-pad section-dark">
          <div className="volunteer-eyebrow"><HeartHandshake size={17} /> YOUR COMMUNITY. YOUR CONTRIBUTION.</div>
          <h1>BUILD IT<br /><em>TOGETHER<span>_</span></em></h1>
          <p>Make room for more builders. Bring your curiosity, ideas and skills, and help AWS SBG GEC Buxar grow.</p>
          <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">VOLUNTEER WITH US <ArrowUpRight size={17} /></a>
          <div className="volunteer-hero-index"><span>01 / SHOW UP</span><span>02 / SHARE WHAT YOU KNOW</span><span>03 / GROW TOGETHER</span></div>
        </section>

        <section className="volunteer-roles section-pad">
          <div className="volunteer-section-heading"><div><div className="section-label">01 / FIND YOUR WAY IN</div><h2>EVERY HAND<br />MOVES US <em>FORWARD<span>_</span></em></h2></div><p>There’s no single way to contribute. Start with what you enjoy and learn alongside the community.</p></div>
          <div className="volunteer-role-grid">
            {volunteerRoles.map(({ number, title, description, icon: Icon }) => (
              <article className="volunteer-role-card" key={number}>
                <span>{number}</span><Icon size={25} /><h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="volunteer-host section-pad section-navy" aria-labelledby="past-volunteer-title">
          <div className="volunteer-host-label"><div className="section-label">VOLUNTEER SPOTLIGHT</div><span>THANK YOU FOR BUILDING WITH US</span></div>
          <div className="volunteer-host-card">
            <img src={vaishnaviSinhaPhoto} alt="Vaishnavi Sinha, past volunteer and event anchor" />
            <div><span>PAST VOLUNTEER · EVENT ANCHOR</span><h2 id="past-volunteer-title">VAISHNAVI SINHA.</h2><p>Vaishnavi helped guide From Zero to Builder: Phase 1 – Foundations as its event anchor.</p></div>
          </div>
        </section>

        <section className="volunteer-join section-pad">
          <span>READY WHEN YOU ARE</span><h2>LET’S MAKE<br /><em>IT HAPPEN<span>_</span></em></h2>
          <p>Say hello in the community and tell us how you’d like to get involved.</p>
          <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} /> JOIN THE WHATSAPP COMMUNITY <ArrowUpRight size={17} /></a>
          <a className="volunteer-back-link" href="/"><ArrowLeft size={15} /> BACK TO THE COMMUNITY</a>
        </section>
      </main>

      <footer className="footer volunteer-footer"><div className="footer-bottom"><span>© 2026 AWS SBG GEC BUXAR</span><a href="/">BACK TO THE MAIN SITE <ArrowUpRight size={13} /></a></div></footer>
    </div>
  );
}

export default VolunteerPage;
