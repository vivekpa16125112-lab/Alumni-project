const { useState, useEffect } = React;

// ========== NAVBAR ==========
function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ["Home", "Directory", "Jobs", "Events", "Mentorship", "News Feed"];
  const ids = ["home", "directory", "jobs", "events", "mentorship", "news"];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <div className="logo">Alumni<span>Connect</span></div>
        <div className="nav-links">
          {links.map((l, i) => <a key={l} href={`#${ids[i]}`}>{l}</a>)}
        </div>
        <div className="nav-actions">
          <button className="btn-outline" onClick={() => onOpenModal('login')}>Log In</button>
          <button className="btn-primary" onClick={() => onOpenModal('register')}>Join Network</button>
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </div>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {links.map((l, i) => <a key={l} href={`#${ids[i]}`} onClick={() => setMenuOpen(false)}>{l}</a>)}
        <button className="btn-primary" onClick={() => { onOpenModal('register'); setMenuOpen(false); }}>Join Network</button>
      </div>
    </nav>
  );
}

// ========== HERO ==========
function Hero({ onOpenModal }) {
  const scrollToDirectory = () => document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="home">
      <div className="hero-bg-shapes">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
      </div>
      <div className="hero-content">
        <div className="hero-badge">🎓 Trusted by 50,000+ Alumni Worldwide</div>
        <h1>Where Alumni<br/><span className="gradient-text">Build Futures</span><br/>Together</h1>
        <p className="hero-sub">Connect with your university network, find mentors, discover job opportunities, and attend reunions — all in one place.</p>
        <div className="hero-btns">
          <button className="btn-primary large" onClick={() => onOpenModal('register')}>Get Started Free</button>
          <button className="btn-ghost large" onClick={scrollToDirectory}>Explore Alumni</button>
        </div>
        <div className="hero-stats">
          <div className="stat"><span>50K+</span><label>Alumni</label></div>
          <div className="stat-divider"></div>
          <div className="stat"><span>1,200+</span><label>Jobs Posted</label></div>
          <div className="stat-divider"></div>
          <div className="stat"><span>300+</span><label>Mentors</label></div>
          <div className="stat-divider"></div>
          <div className="stat"><span>80+</span><label>Events/Year</label></div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="profile-card floating">
          <div className="pc-avatar" style={{ background: '#6C63FF' }}>RK</div>
          <div className="pc-info"><strong>Rahul Kumar</strong><span>Batch of 2019 · Google</span><div className="pc-tag">🟢 Open to Mentor</div></div>
        </div>
        <div className="profile-card floating delay1">
          <div className="pc-avatar" style={{ background: '#FF6584' }}>AP</div>
          <div className="pc-info"><strong>Ananya Patel</strong><span>Batch of 2021 · Microsoft</span><div className="pc-tag">💼 Hiring</div></div>
        </div>
        <div className="profile-card floating delay2">
          <div className="pc-avatar" style={{ background: '#43D9A2' }}>SM</div>
          <div className="pc-info"><strong>Siddharth Mehta</strong><span>Batch of 2018 · Startup Founder</span><div className="pc-tag">🎤 Speaking at Summit</div></div>
        </div>
      </div>
    </section>
  );
}

// ========== ACHIEVEMENTS TICKER ==========
function AchievementsTicker() {
  const items = [
    "🏆 Priya Sharma promoted to VP at Amazon",
    "🚀 Rohan Gupta raised $5M seed round",
    "🎓 Dr. Kavya Reddy published in Nature",
    "🏅 Arjun Singh joined NASA's Mars Mission team",
    "💡 Alumni Hackathon 2024 — Register Now!",
    "🤝 500 new mentor-mentee connections this month",
  ];
  return (
    <div className="achievements-bar">
      <div className="ticker">
        {[...items, ...items].map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

// ========== ALUMNI DIRECTORY ==========
function AlumniCard({ a, onConnect, onMentorRequest }) {
  const initials = a.name.split(' ').map(n => n[0]).join('');
  return (
    <div className="alumni-card">
      <div className="alumni-avatar" style={{ background: a.color }}>{initials}</div>
      <h4>{a.name}</h4>
      <p className="alumni-role">{a.role}</p>
      <p style={{ fontSize: '0.78rem', color: '#9CA3AF', marginBottom: '8px' }}>
        Batch of {a.batch} {a.mentor ? '· 🟢 Open to Mentor' : ''}
      </p>
      <div className="alumni-tags">
        {a.tags.map(t => <span key={t} className="alumni-tag">{t}</span>)}
      </div>
      <div className="alumni-card-actions">
        <button className="btn-sm primary" onClick={() => onConnect(a.name)}>Connect</button>
        {a.mentor
          ? <button className="btn-sm secondary" onClick={onMentorRequest}>Request Mentor</button>
          : <button className="btn-sm secondary" onClick={() => alert(`Message sent to ${a.name}! 💬`)}>Message</button>}
      </div>
    </div>
  );
}

function AlumniDirectory({ onOpenModal }) {
  const [search, setSearch] = useState('');
  const [batch, setBatch] = useState('');
  const [industry, setIndustry] = useState('');
  const [location, setLocation] = useState('');

  const filtered = alumniData.filter(a => {
    const s = search.toLowerCase();
    const matchSearch = !s || a.name.toLowerCase().includes(s) || a.role.toLowerCase().includes(s) || a.tags.some(t => t.toLowerCase().includes(s));
    return matchSearch && (!batch || a.batch === batch) && (!industry || a.industry === industry) && (!location || a.location === location);
  });

  return (
    <section className="section" id="directory">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Alumni Directory</div>
          <h2>Find Your <span className="gradient-text">People</span></h2>
          <p>Search across batches, locations, industries, and companies</p>
        </div>
        <div className="search-bar-wrap">
          <div className="search-bar">
            <input type="text" placeholder="Search alumni by name, company, skill..." value={search} onChange={e => setSearch(e.target.value)} />
            <div className="search-filters">
              <select value={batch} onChange={e => setBatch(e.target.value)}>
                <option value="">All Batches</option>
                <option value="2018">Batch 2018</option>
                <option value="2019">Batch 2019</option>
                <option value="2020">Batch 2020</option>
                <option value="2021">Batch 2021</option>
                <option value="2022">Batch 2022</option>
              </select>
              <select value={industry} onChange={e => setIndustry(e.target.value)}>
                <option value="">All Industries</option>
                <option value="tech">Technology</option>
                <option value="finance">Finance</option>
                <option value="healthcare">Healthcare</option>
                <option value="education">Education</option>
                <option value="startup">Startup</option>
              </select>
              <select value={location} onChange={e => setLocation(e.target.value)}>
                <option value="">All Locations</option>
                <option value="bangalore">Bangalore</option>
                <option value="mumbai">Mumbai</option>
                <option value="delhi">Delhi</option>
                <option value="usa">USA</option>
                <option value="uk">UK</option>
              </select>
            </div>
          </div>
        </div>
        <div className="alumni-grid">
          {filtered.map(a => (
            <AlumniCard key={a.name} a={a}
              onConnect={(name) => alert(`Connection request sent to ${name}! 🤝`)}
              onMentorRequest={() => onOpenModal('mentor')} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ========== JOBS ==========
function JobCard({ j }) {
  return (
    <div className="job-card">
      <div className="job-header">
        <div className="job-logo">{j.logo}</div>
        <div><div className="job-title">{j.title}</div><div className="job-company">{j.company}</div></div>
      </div>
      <span className={`job-badge ${j.badge}`}>{j.badgeText}</span>
      <div className="job-meta">
        <span>📍 {j.location}</span>
        <span>💰 {j.salary}</span>
      </div>
      <div className="job-footer">
        <span className="posted-by">{j.postedBy}</span>
        <button className="btn-sm primary" onClick={() => alert('Applied successfully! Good luck 🎯')}>Apply</button>
      </div>
    </div>
  );
}

function JobBoard() {
  return (
    <section className="section dark-section" id="jobs">
      <div className="container">
        <div className="section-header light">
          <div className="eyebrow">Job Board</div>
          <h2>Opportunities from <span className="gradient-text">Your Network</span></h2>
          <p>Jobs and internships posted exclusively by alumni</p>
        </div>
        <div className="jobs-grid">
          {jobsData.map(j => <JobCard key={j.title} j={j} />)}
        </div>
        <div className="center-btn">
          <button className="btn-primary large">View All 1,200+ Jobs</button>
        </div>
      </div>
    </section>
  );
}

// ========== MENTORSHIP ==========
function MentorCard({ m, onBook }) {
  return (
    <div className="mentor-card">
      <div className="mentor-avatar" style={{ background: m.color }}>{m.initials}</div>
      <div className="mentor-info">
        <strong>{m.name}</strong>
        <span>{m.role}</span>
        <div className="mentor-skills">{m.skills.map(s => <span key={s} className="mentor-skill">{s}</span>)}</div>
      </div>
      <div>
        <div className="mentor-rating">{m.rating}</div>
        <button className="btn-sm primary" style={{ marginTop: '8px' }} onClick={onBook}>Book</button>
      </div>
    </div>
  );
}

function Mentorship({ onOpenModal }) {
  const features = [
    { icon: "🤖", title: "AI Matching", desc: "Smart algorithm matches you with mentors based on your goals, field, and batch" },
    { icon: "📅", title: "Easy Scheduling", desc: "Book 1-on-1 sessions directly from the platform with calendar integration" },
    { icon: "🎯", title: "Goal Tracking", desc: "Set milestones, track progress, and celebrate achievements together" },
    { icon: "💬", title: "Private Messaging", desc: "Secure direct and group messaging for mentors and mentees" },
  ];
  return (
    <section className="section" id="mentorship">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Mentorship Program</div>
          <h2>Get Guided by the <span className="gradient-text">Best</span></h2>
          <p>Our AI-powered system matches you with the right mentor based on your goals</p>
        </div>
        <div className="mentorship-layout">
          <div className="mentorship-info">
            {features.map(f => (
              <div className="m-feature" key={f.title}>
                <div className="m-icon">{f.icon}</div>
                <div><strong>{f.title}</strong><p>{f.desc}</p></div>
              </div>
            ))}
            <button className="btn-primary" onClick={() => onOpenModal('mentor')}>Find My Mentor</button>
          </div>
          <div className="mentors-list">
            {mentorsData.map(m => <MentorCard key={m.name} m={m} onBook={() => onOpenModal('mentor')} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

// ========== EVENTS ==========
function EventCard({ e, onRsvp }) {
  return (
    <div className="event-card">
      <div className="event-banner" style={{ background: e.bg }}>
        {e.emoji}
        <span className="event-date-badge">📅 {e.date}</span>
      </div>
      <div className="event-body">
        <h4>{e.title}</h4>
        <p>{e.desc}</p>
        <div className="event-footer">
          <span className="event-meta">📍 {e.location}</span>
          <span className="rsvp-count">✅ {e.rsvp}</span>
        </div>
        <button className="btn-sm primary" style={{ marginTop: '14px', width: '100%' }} onClick={() => onRsvp(e.title)}>RSVP Now</button>
      </div>
    </div>
  );
}

function Events({ onOpenModal, setRsvpTitle }) {
  return (
    <section className="section dark-section" id="events">
      <div className="container">
        <div className="section-header light">
          <div className="eyebrow">Events & Reunions</div>
          <h2>Never Miss a <span className="gradient-text">Moment</span></h2>
          <p>Reunions, workshops, hackathons, and networking nights</p>
        </div>
        <div className="events-grid">
          {eventsData.map(e => (
            <EventCard key={e.title} e={e} onRsvp={(title) => { setRsvpTitle(`RSVP: ${title}`); onOpenModal('rsvp'); }} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ========== NEWS FEED ==========
function NewsPost({ p }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(p.likes);

  const toggleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  return (
    <div className="news-post">
      <div className="post-header">
        <div className="post-avatar" style={{ background: p.color }}>{p.initials}</div>
        <div className="post-meta"><strong>{p.name}</strong><span>{p.role}</span></div>
      </div>
      <div className="post-body">{p.content}</div>
      <div className="post-actions">
        <button className="post-action" style={{ color: liked ? '#6C63FF' : '' }} onClick={toggleLike}>👍 <span>{likes}</span></button>
        <button className="post-action" onClick={() => alert('Comments coming soon! 💬')}>💬 {p.comments} Comments</button>
        <button className="post-action" onClick={() => alert('Post shared! 🔗')}>🔗 Share</button>
      </div>
    </div>
  );
}

function NewsFeed({ onOpenModal }) {
  return (
    <section className="section" id="news">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">News Feed</div>
          <h2>What's Happening in Your <span className="gradient-text">Network</span></h2>
        </div>
        <div className="news-layout">
          <div className="news-feed">
            {newsData.map(p => <NewsPost key={p.name} p={p} />)}
          </div>
          <div className="news-sidebar">
            <div className="sidebar-card">
              <h4>🔥 Trending in Network</h4>
              <ul>
                <li>#AlumniHackathon2024</li>
                <li>#StartupFunding</li>
                <li>#CampusReunion</li>
                <li>#MentorshipWeek</li>
                <li>#TechTalks</li>
              </ul>
            </div>
            <div className="sidebar-card">
              <h4>💰 Support Alumni Scholarships</h4>
              <p>Help the next generation of students achieve their dreams.</p>
              <div className="fundraise-bar"><div className="fundraise-fill" style={{ width: '68%' }}></div></div>
              <span className="fundraise-text">₹6.8L raised of ₹10L goal</span>
              <button className="btn-primary" style={{ width: '100%', marginTop: '12px' }} onClick={() => onOpenModal('donate')}>Donate Now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ========== INDUSTRY CHAPTERS ==========
function Chapters() {
  const chapters = [
    { icon: "💻", name: "Technology", members: "12,400 members", clr: "#6C63FF" },
    { icon: "💰", name: "Finance", members: "8,200 members", clr: "#FF6584" },
    { icon: "🏥", name: "Healthcare", members: "5,600 members", clr: "#43D9A2" },
    { icon: "🎓", name: "Education", members: "4,100 members", clr: "#FFA500" },
    { icon: "🚀", name: "Startups", members: "7,800 members", clr: "#FF4D6D" },
    { icon: "🌍", name: "Global Alumni", members: "3,200 members", clr: "#0EA5E9" },
  ];
  return (
    <section className="section chapters-section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Industry Chapters</div>
          <h2>Find Your <span className="gradient-text">Tribe</span></h2>
        </div>
        <div className="chapters-grid">
          {chapters.map(c => (
            <div className="chapter-card" key={c.name} style={{ '--clr': c.clr }}>
              {c.icon}<span>{c.name}</span><small>{c.members}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ========== FOOTER ==========
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">Alumni<span>Connect</span></div>
            <p>Building bridges between generations of achievers.</p>
            <div className="socials"><a href="#">LinkedIn</a><a href="#">Twitter</a><a href="#">Instagram</a></div>
          </div>
          <div className="footer-links">
            <h5>Platform</h5>
            <a href="#">Directory</a><a href="#">Job Board</a><a href="#">Events</a><a href="#">Mentorship</a>
          </div>
          <div className="footer-links">
            <h5>Institution</h5>
            <a href="#">Admin Dashboard</a><a href="#">Analytics</a><a href="#">Fundraising</a><a href="#">Verification</a>
          </div>
          <div className="footer-links">
            <h5>Support</h5>
            <a href="#">Help Center</a><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Contact</a>
          </div>
        </div>
        <div className="footer-bottom"><p>© 2024 AlumniConnect. Built with ❤️ for alumni communities worldwide.</p></div>
      </div>
    </footer>
  );
}

// ========== MODALS ==========
function ModalShell({ id, openModal, onClose, children }) {
  if (openModal !== id) return null;
  return (
    <div className="modal-overlay open" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>
        {children}
      </div>
    </div>
  );
}

function LoginModal({ openModal, onClose, onSwitch }) {
  return (
    <ModalShell id="login" openModal={openModal} onClose={onClose}>
      <h3>Welcome Back</h3>
      <p className="modal-sub">Log in to your alumni account</p>
      <div className="form-group"><label>Email</label><input type="email" placeholder="your@email.com" /></div>
      <div className="form-group"><label>Password</label><input type="password" placeholder="••••••••" /></div>
      <button className="btn-primary" style={{ width: '100%' }}>Log In</button>
      <p className="modal-switch">Don't have an account? <a onClick={() => onSwitch('register')}>Join Now</a></p>
    </ModalShell>
  );
}

function RegisterModal({ openModal, onClose, onSwitch }) {
  return (
    <ModalShell id="register" openModal={openModal} onClose={onClose}>
      <h3>Join AlumniConnect</h3>
      <p className="modal-sub">Create your alumni profile</p>
      <div className="form-row">
        <div className="form-group"><label>First Name</label><input type="text" placeholder="Rahul" /></div>
        <div className="form-group"><label>Last Name</label><input type="text" placeholder="Kumar" /></div>
      </div>
      <div className="form-group"><label>Email</label><input type="email" placeholder="your@email.com" /></div>
      <div className="form-group"><label>Graduation Year</label>
        <select><option>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select>
      </div>
      <div className="form-group"><label>Current Company</label><input type="text" placeholder="Google, Microsoft, etc." /></div>
      <button className="btn-primary" style={{ width: '100%' }}>Create Account</button>
      <p className="modal-switch">Already a member? <a onClick={() => onSwitch('login')}>Log In</a></p>
    </ModalShell>
  );
}

function MentorModal({ openModal, onClose }) {
  return (
    <ModalShell id="mentor" openModal={openModal} onClose={onClose}>
      <h3>Find Your Mentor</h3>
      <p className="modal-sub">Tell us your goals and we'll match you</p>
      <div className="form-group"><label>Your Field of Interest</label>
        <select><option>Software Engineering</option><option>Product Management</option><option>Data Science</option><option>Finance</option><option>Entrepreneurship</option></select>
      </div>
      <div className="form-group"><label>Primary Goal</label>
        <select><option>Career Switch</option><option>Interview Prep</option><option>Startup Advice</option><option>Higher Studies</option><option>Leadership</option></select>
      </div>
      <div className="form-group"><label>Preferred Session Format</label>
        <select><option>Video Call</option><option>Chat Only</option><option>In-Person (if nearby)</option></select>
      </div>
      <button className="btn-primary" style={{ width: '100%' }} onClick={() => { onClose(); alert('🎉 Great! We found 3 mentor matches for you. Check your email!'); }}>Match Me Now</button>
    </ModalShell>
  );
}

function DonateModal({ openModal, onClose }) {
  const [selected, setSelected] = useState(1000);
  const amounts = [500, 1000, 2500, 5000];
  return (
    <ModalShell id="donate" openModal={openModal} onClose={onClose}>
      <h3>Support Our Scholars</h3>
      <p className="modal-sub">Your contribution changes lives</p>
      <div className="donate-amounts">
        {amounts.map(amt => (
          <button key={amt} className={`donate-btn ${selected === amt ? 'active' : ''}`} onClick={() => setSelected(amt)}>₹{amt.toLocaleString()}</button>
        ))}
      </div>
      <div className="form-group"><label>Card Number</label><input type="text" placeholder="1234 5678 9012 3456" /></div>
      <div className="form-row">
        <div className="form-group"><label>Expiry</label><input type="text" placeholder="MM/YY" /></div>
        <div className="form-group"><label>CVV</label><input type="text" placeholder="123" /></div>
      </div>
      <button className="btn-primary" style={{ width: '100%' }} onClick={() => { onClose(); alert('🙏 Thank you for your generous donation!'); }}>Donate Now</button>
    </ModalShell>
  );
}

function RsvpModal({ openModal, onClose, title }) {
  return (
    <ModalShell id="rsvp" openModal={openModal} onClose={onClose}>
      <h3>{title || "RSVP for Event"}</h3>
      <p className="modal-sub">Confirm your attendance</p>
      <div className="form-group"><label>Name</label><input type="text" placeholder="Your full name" /></div>
      <div className="form-group"><label>Email</label><input type="email" placeholder="your@email.com" /></div>
      <div className="form-group"><label>Number of Guests</label><select><option>1</option><option>2</option><option>3</option><option>4</option></select></div>
      <button className="btn-primary" style={{ width: '100%' }} onClick={() => { onClose(); alert('✅ RSVP confirmed! See you there!'); }}>Confirm RSVP</button>
    </ModalShell>
  );
}

// ========== ROOT APP ==========
function App() {
  const [openModal, setOpenModal] = useState(null);
  const [rsvpTitle, setRsvpTitle] = useState("RSVP for Event");

  const handleOpen = (id) => setOpenModal(id);
  const handleClose = () => setOpenModal(null);

  useEffect(() => {
    document.body.style.overflow = openModal ? 'hidden' : '';
  }, [openModal]);

  return (
    <>
      <Navbar onOpenModal={handleOpen} />
      <Hero onOpenModal={handleOpen} />
      <AchievementsTicker />
      <AlumniDirectory onOpenModal={handleOpen} />
      <JobBoard />
      <Mentorship onOpenModal={handleOpen} />
      <Events onOpenModal={handleOpen} setRsvpTitle={setRsvpTitle} />
      <NewsFeed onOpenModal={handleOpen} />
      <Chapters />
      <Footer />

      <LoginModal openModal={openModal} onClose={handleClose} onSwitch={handleOpen} />
      <RegisterModal openModal={openModal} onClose={handleClose} onSwitch={handleOpen} />
      <MentorModal openModal={openModal} onClose={handleClose} />
      <DonateModal openModal={openModal} onClose={handleClose} />
      <RsvpModal openModal={openModal} onClose={handleClose} title={rsvpTitle} />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
