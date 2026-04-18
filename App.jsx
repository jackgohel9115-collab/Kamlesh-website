const heroImage = '/Photo.png'
const labImage = '/lab-team.jpeg'

const navItems = ['Marketplace', 'Research', 'Community', 'About', 'Contact']

const cards = [
  {
    title: 'Marketplace',
    subtitle: 'Startup & Industry',
    text: 'Turning waste into value-added carbon materials for wastewater treatment, circular manufacturing, and sustainable environmental applications.',
  },
  {
    title: 'Research',
    subtitle: 'Academic Work',
    text: 'Focused on microwave-assisted pyrolysis, activated biochar, adsorption science, and sustainable process engineering at Dalhousie University.',
  },
  {
    title: 'Community',
    subtitle: 'Collaboration & Impact',
    text: 'Building connections across academia, industry, and entrepreneurship to create practical solutions with real environmental value.',
  },
]

const highlights = [
  'MASc, Chemical Engineering — Dalhousie University',
  'Founder & CEO — Maple Carbon Technologies',
  'Gold Medalist in Chemical Engineering',
  'Research focus in waste valorization and wastewater treatment',
  'Industrial background in production, process operations, and quality systems',
  'Awarded for excellence in communication and research',
]

const styles = {
  page: { minHeight: '100vh', background: '#f6f1eb', color: '#1d1b18' },
  header: {
    position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid rgba(0,0,0,0.05)',
    background: 'rgba(246, 241, 235, 0.92)', backdropFilter: 'blur(10px)'
  },
  shell: { maxWidth: 1240, margin: '0 auto', padding: '0 24px' },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0' },
  name: { fontSize: 18, fontWeight: 700, letterSpacing: '0.08em' },
  subname: { marginTop: 6, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.22em', opacity: 0.45 },
  nav: { display: 'flex', gap: 28, flexWrap: 'wrap' },
  navLink: { fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.18em', opacity: 0.72 },
  hero: {
    display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 40,
    padding: '56px 24px 80px', maxWidth: 1240, margin: '0 auto'
  },
  eyebrow: { fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.28em', opacity: 0.45 },
  h1: { fontSize: 'clamp(42px, 7vw, 74px)', lineHeight: 1.02, fontWeight: 700, margin: '16px 0 0', maxWidth: 760 },
  lead: { marginTop: 28, maxWidth: 700, fontSize: 20, lineHeight: 1.8, opacity: 0.72 },
  buttonRow: { display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 36 },
  buttonPrimary: {
    background: '#1d1b18', color: '#fff', padding: '14px 26px', borderRadius: 999,
    fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.16em', display: 'inline-block'
  },
  buttonSecondary: {
    border: '1px solid rgba(0,0,0,0.15)', padding: '14px 26px', borderRadius: 999,
    fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.16em', display: 'inline-block', background: 'rgba(255,255,255,0.55)'
  },
  imageFrame: { background: '#d8cbbd', borderRadius: 36, padding: 20, boxShadow: '0 20px 60px rgba(0,0,0,0.08)' },
  imageInner: { position: 'relative', minHeight: 620, overflow: 'hidden', borderRadius: 30 },
  image: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' },
  overlay: { position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.36), rgba(0,0,0,0.03) 42%)' },
  imageCard: {
    position: 'absolute', left: 32, right: 32, bottom: 32, background: 'rgba(255,255,255,0.78)',
    backdropFilter: 'blur(10px)', borderRadius: 28, padding: 24
  },
  cardGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 24, paddingBottom: 12 },
  card: { background: 'rgba(255,255,255,0.78)', borderRadius: 32, padding: 32, boxShadow: '0 10px 30px rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.05)' },
  section: { padding: '72px 0' },
  twoCol: { display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 40, alignItems: 'start' },
  sectionH2: { fontSize: 44, lineHeight: 1.12, fontWeight: 700, margin: '16px 0 0' },
  sectionP: { fontSize: 20, lineHeight: 1.8, opacity: 0.72 },
  thesisCard: { overflow: 'hidden', borderRadius: 30, background: '#fff', boxShadow: '0 12px 30px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)' },
  thesisBottom: { background: '#1d1b18', color: '#fff', padding: 32 },
  aboutSection: { background: 'rgba(255,255,255,0.55)', padding: '72px 0' },
  communityGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 },
  tanCard: { borderRadius: 34, background: '#d8cbbd', padding: 32, boxShadow: '0 16px 40px rgba(0,0,0,0.05)' },
  highlightGrid: { display: 'grid', gap: 16 },
  highlight: { background: '#fff', borderRadius: 24, padding: 24, border: '1px solid rgba(0,0,0,0.05)', fontSize: 17, lineHeight: 1.7, opacity: 0.8 },
  footer: { borderTop: '1px solid rgba(0,0,0,0.05)', background: '#1d1b18', color: '#fff', padding: '72px 0' },
  footerP: { marginTop: 24, maxWidth: 760, fontSize: 20, lineHeight: 1.8, opacity: 0.72 },
}

function SectionLabel({ children, dark = false }) {
  return (
    <p style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.28em', opacity: dark ? 0.45 : 0.45, color: dark ? '#fff' : undefined }}>
      {children}
    </p>
  )
}

export default function App() {
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={{ ...styles.shell, ...styles.headerRow }}>
          <div>
            <div style={styles.name}>KAMLESHKUMAR GOHEL</div>
            <div style={styles.subname}>Chemical Engineer · Researcher · Founder</div>
          </div>
          <nav style={styles.nav}>
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} style={styles.navLink}>{item}</a>
            ))}
          </nav>
        </div>
      </header>

      <section style={styles.hero}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={styles.eyebrow}>Personal Website</div>
          <h1 style={styles.h1}>Kamlesh is a chemical engineer, researcher, and founder advancing sustainable materials through waste valorization.</h1>
          <p style={styles.lead}>
            From brewery waste to value-added carbon materials, my work brings together research, entrepreneurship,
            and environmental impact to develop practical solutions for wastewater treatment and circular industry.
          </p>
          <div style={styles.buttonRow}>
            <a href="#research" style={styles.buttonPrimary}>View Research</a>
            <a href="#contact" style={styles.buttonSecondary}>Contact</a>
          </div>
        </div>

        <div style={styles.imageFrame}>
          <div style={styles.imageInner}>
            <img src={heroImage} alt="Kamleshkumar Gohel portrait" style={styles.image} />
            <div style={styles.overlay} />
            <div style={styles.imageCard}>
              <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.28em', opacity: 0.5 }}>Featured Profile</div>
              <div style={{ marginTop: 12, fontSize: 34, lineHeight: 1.12, fontWeight: 700 }}>Researcher. Founder. Circular Innovation Builder.</div>
              <div style={{ marginTop: 16, fontSize: 16, lineHeight: 1.7, opacity: 0.72 }}>
                A premium editorial-style profile adapted to your work in research, sustainability, and commercialization.
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={styles.shell}>
        <section style={styles.cardGrid}>
          {cards.map((card) => (
            <div key={card.title} id={card.title.toLowerCase()} style={styles.card}>
              <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.25em', opacity: 0.45 }}>{card.subtitle}</div>
              <h2 style={{ marginTop: 16, fontSize: 34, lineHeight: 1.15 }}>{card.title}</h2>
              <p style={{ marginTop: 20, fontSize: 16, lineHeight: 1.9, opacity: 0.7 }}>{card.text}</p>
            </div>
          ))}
        </section>
      </div>

      <section id="research" style={styles.section}>
        <div style={styles.shell}>
          <div style={styles.twoCol}>
            <div>
              <SectionLabel>Research</SectionLabel>
              <h2 style={styles.sectionH2}>A focused body of work in biochar, pyrolysis, adsorption, and environmental engineering.</h2>
            </div>
            <div>
              <p style={styles.sectionP}>
                My graduate research examines how microwave-assisted pyrolysis and chemical activation influence the structure,
                chemistry, and adsorption performance of biochar produced from brewery waste.
              </p>
              <p style={{ ...styles.sectionP, marginTop: 18 }}>
                This work is rooted in waste valorization and aims to support lower-cost, more sustainable materials for wastewater treatment,
                pollutant removal, and circular manufacturing systems.
              </p>
              <div style={{ marginTop: 22, ...styles.thesisCard }}>
                <img src={labImage} alt="Kamleshkumar Gohel in laboratory" style={{ width: '100%', height: 360, objectFit: 'cover', display: 'block' }} />
                <div style={styles.thesisBottom}>
                  <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.26em', opacity: 0.55 }}>Featured Thesis</div>
                  <div style={{ marginTop: 12, fontSize: 30, lineHeight: 1.25, fontWeight: 700 }}>
                    Investigating the Influence of Microwave-Assisted Pyrolysis Parameters on Adsorption Characteristics of Biochar
                  </div>
                  <div style={{ marginTop: 16, fontSize: 16, lineHeight: 1.9, opacity: 0.8 }}>
                    A thesis centered on building high-performance adsorbents from waste-derived biomass and understanding the processing variables that shape their environmental performance.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" style={styles.aboutSection}>
        <div style={styles.shell}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
            <div>
              <SectionLabel>About</SectionLabel>
              <h2 style={styles.sectionH2}>A profile shaped by research depth, industrial experience, and entrepreneurial drive.</h2>
            </div>
            <div>
              <p style={styles.sectionP}>
                I am a chemical engineer with experience spanning academic research, process operations, and startup development.
                My work is driven by the belief that waste streams can become valuable resources through smart engineering and sustainable design.
              </p>
              <p style={{ ...styles.sectionP, marginTop: 18 }}>
                Alongside research at Dalhousie University, I founded Maple Carbon Technologies to explore real-world pathways for commercializing sustainable carbon materials.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="community" style={styles.section}>
        <div style={styles.shell}>
          <div style={styles.communityGrid}>
            <div style={styles.tanCard}>
              <SectionLabel>Community</SectionLabel>
              <h2 style={styles.sectionH2}>Meaningful work grows through collaboration.</h2>
              <p style={{ ...styles.sectionP, marginTop: 20 }}>
                I am interested in connecting with researchers, breweries, wastewater stakeholders, sustainability professionals,
                and founders who want to build circular, practical, and scalable solutions.
              </p>
            </div>
            <div style={styles.highlightGrid}>
              {highlights.map((item) => (
                <div key={item} style={styles.highlight}>{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" style={styles.footer}>
        <div style={styles.shell}>
          <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.28em', opacity: 0.45 }}>Stay In Touch</div>
          <h2 style={{ marginTop: 16, maxWidth: 960, fontSize: 'clamp(40px, 5vw, 56px)', lineHeight: 1.12, fontWeight: 700 }}>
            For research collaborations, startup conversations, speaking opportunities, or sustainability partnerships.
          </h2>
          <p style={styles.footerP}>
            Replace the placeholder email and LinkedIn link below before publishing. Once you push these files to GitHub,
            you can deploy the site on Vercel for free.
          </p>
          <div style={styles.buttonRow}>
            <a href="mailto:your@email.com" style={{ ...styles.buttonPrimary, background: '#fff', color: '#1d1b18' }}>Email Me</a>
            <a href="https://linkedin.com" style={{ ...styles.buttonSecondary, color: '#fff', border: '1px solid rgba(255,255,255,0.2)', background: 'transparent' }}>LinkedIn</a>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 980px) {
          nav { display:none !important; }
          section[style*="grid-template-columns: 1.05fr 0.95fr"],
          div[style*="grid-template-columns: 0.9fr 1.1fr"],
          div[style*="grid-template-columns: 1fr 1fr"],
          section[style*="repeat(3"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
