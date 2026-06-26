// ========== DATA ==========
const alumniData = [
  { name: "Rahul Kumar", role: "Senior SWE @ Google", batch: "2019", industry: "tech", location: "bangalore", tags: ["React", "ML", "DSA"], color: "#6C63FF", mentor: true },
  { name: "Ananya Patel", role: "Product Manager @ Microsoft", batch: "2021", industry: "tech", location: "usa", tags: ["Product", "Strategy", "UX"], color: "#FF6584", mentor: false },
  { name: "Siddharth Mehta", role: "Founder @ PayNext", batch: "2018", industry: "startup", location: "mumbai", tags: ["Fintech", "Startup", "Python"], color: "#43D9A2", mentor: true },
  { name: "Priya Sharma", role: "VP Engineering @ Amazon", batch: "2017", industry: "tech", location: "usa", tags: ["Leadership", "Cloud", "AWS"], color: "#FFA500", mentor: true },
  { name: "Arjun Singh", role: "Quant Analyst @ Goldman Sachs", batch: "2020", industry: "finance", location: "uk", tags: ["Finance", "Python", "Trading"], color: "#FF4D6D", mentor: false },
  { name: "Kavya Reddy", role: "ML Engineer @ OpenAI", batch: "2022", industry: "tech", location: "usa", tags: ["AI", "PyTorch", "NLP"], color: "#0EA5E9", mentor: false },
  { name: "Rohan Gupta", role: "Co-Founder @ EduTech India", batch: "2019", industry: "startup", location: "delhi", tags: ["EdTech", "Sales", "Growth"], color: "#8B5CF6", mentor: true },
  { name: "Neha Joshi", role: "Doctor @ AIIMS Mumbai", batch: "2016", industry: "healthcare", location: "mumbai", tags: ["Medicine", "Research", "Public Health"], color: "#EC4899", mentor: false },
  { name: "Vikram Nair", role: "Professor @ IIT Delhi", batch: "2015", industry: "education", location: "delhi", tags: ["Research", "Academia", "Physics"], color: "#14B8A6", mentor: true },
  { name: "Divya Menon", role: "Data Scientist @ Netflix", batch: "2021", industry: "tech", location: "usa", tags: ["Data", "SQL", "Statistics"], color: "#F59E0B", mentor: false },
  { name: "Amit Verma", role: "iOS Developer @ Apple", batch: "2020", industry: "tech", location: "usa", tags: ["Swift", "iOS", "AR"], color: "#3B82F6", mentor: false },
  { name: "Shreya Kapoor", role: "Finance Lead @ JP Morgan", batch: "2018", industry: "finance", location: "uk", tags: ["Banking", "Excel", "Risk"], color: "#D946EF", mentor: true },
];

const jobsData = [
  { logo: "🔷", company: "Google", title: "Software Engineer II", location: "📍 Bangalore", type: "Full-time", salary: "₹35-45 LPA", badge: "badge-full", badgeText: "Full-time", postedBy: "Posted by Rahul Kumar (Batch '19)" },
  { logo: "🟦", company: "Microsoft", title: "Product Manager Intern", location: "📍 Hyderabad", type: "Internship", salary: "₹80K/month", badge: "badge-intern", badgeText: "Internship", postedBy: "Posted by Ananya Patel (Batch '21)" },
  { logo: "🚀", company: "PayNext (Startup)", title: "Full Stack Developer", location: "🌐 Remote", type: "Remote", salary: "₹20-28 LPA", badge: "badge-remote", badgeText: "Remote", postedBy: "Posted by Siddharth Mehta (Batch '18)" },
  { logo: "🟠", company: "Amazon", title: "Cloud Solutions Architect", location: "📍 USA", type: "Full-time", salary: "$160K+", badge: "badge-full", badgeText: "Full-time", postedBy: "Posted by Priya Sharma (Batch '17)" },
  { logo: "📊", company: "Goldman Sachs", title: "Quantitative Analyst", location: "📍 London", type: "Contract", salary: "£80-100K", badge: "badge-contract", badgeText: "Contract", postedBy: "Posted by Arjun Singh (Batch '20)" },
  { logo: "🤖", company: "OpenAI", title: "Research Intern – NLP", location: "🌐 Remote", type: "Internship", salary: "$8,000/month", badge: "badge-intern", badgeText: "Internship", postedBy: "Posted by Kavya Reddy (Batch '22)" },
];

const eventsData = [
  { emoji: "🎉", bg: "linear-gradient(135deg,#6C63FF,#A78BFA)", title: "Annual Grand Alumni Reunion 2024", desc: "A night of memories, networking, and celebration with 5,000+ alumni.", date: "Dec 15, 2024", location: "Mumbai", rsvp: "1,240 attending" },
  { emoji: "💡", bg: "linear-gradient(135deg,#FF6584,#FF8FA3)", title: "Alumni Hackathon – Build for India", desc: "48-hour hackathon to solve real-world problems. Prizes worth ₹10L.", date: "Nov 8-10, 2024", location: "Online", rsvp: "856 attending" },
  { emoji: "🤝", bg: "linear-gradient(135deg,#43D9A2,#14B8A6)", title: "Mentorship Week 2024", desc: "Book sessions with 150+ senior alumni across tech, finance, and healthcare.", date: "Oct 21-27, 2024", location: "Virtual", rsvp: "2,100 attending" },
  { emoji: "🎤", bg: "linear-gradient(135deg,#FFA500,#F59E0B)", title: "Alumni Speaker Series: Future of AI", desc: "Industry leaders discuss the next decade of artificial intelligence.", date: "Oct 5, 2024", location: "Bangalore", rsvp: "640 attending" },
  { emoji: "🏅", bg: "linear-gradient(135deg,#FF4D6D,#E11D48)", title: "Alumni Awards Night", desc: "Celebrating outstanding achievements by our alumni community.", date: "Jan 18, 2025", location: "Delhi", rsvp: "980 attending" },
  { emoji: "🌏", bg: "linear-gradient(135deg,#0EA5E9,#38BDF8)", title: "USA Chapter Networking Night", desc: "Bay Area meetup for alumni in tech and startups.", date: "Nov 30, 2024", location: "San Francisco", rsvp: "312 attending" },
];

const newsData = [
  { name: "Priya Sharma", initials: "PS", color: "#FFA500", role: "VP Engineering @ Amazon · 2h ago", content: "Thrilled to share that I've been promoted to VP of Engineering at Amazon! Grateful for the incredible mentors from our alumni network who guided me through this journey. If you're navigating leadership transitions, feel free to reach out. 🚀 #Grateful #AlumniLove", likes: 312, comments: 47 },
  { name: "Rohan Gupta", initials: "RG", color: "#8B5CF6", role: "Co-Founder @ EduTech India · 5h ago", content: "Excited to announce that EduTech India just closed our Series A — $5M raised! This journey started with a late-night conversation at our college alumni meetup. Shoutout to everyone who believed in us early. Next stop: empowering 1 million students. 💡", likes: 528, comments: 93 },
  { name: "Kavya Reddy", initials: "KR", color: "#0EA5E9", role: "ML Engineer @ OpenAI · 1d ago", content: "Just published my first paper in Nature — 'Emergent Reasoning in Large Language Models'. Years of research, countless rejections, but this alumni network kept me going. If anyone wants to discuss AI research career paths, my DMs are open!", likes: 1204, comments: 156 },
  { name: "Vikram Nair", initials: "VN", color: "#14B8A6", role: "Professor @ IIT Delhi · 2d ago", content: "Applications open for the Alumni Scholarship Fund 2024! We're awarding ₹50,000 each to 20 deserving students. This fund is entirely supported by our alumni community. Please share with anyone who might benefit. 🎓 #GiveBack #AlumniScholarship", likes: 445, comments: 62 },
];

const mentorsData = [
  { name: "Priya Sharma", initials: "PS", color: "#FFA500", role: "VP Engineering @ Amazon", skills: ["Leadership", "Cloud", "Career Growth"], rating: "⭐ 4.9" },
  { name: "Siddharth Mehta", initials: "SM", color: "#43D9A2", role: "Startup Founder", skills: ["Entrepreneurship", "Fundraising", "Product"], rating: "⭐ 4.8" },
  { name: "Vikram Nair", initials: "VN", color: "#14B8A6", role: "Professor @ IIT Delhi", skills: ["Research", "PhD Prep", "Academia"], rating: "⭐ 4.9" },
  { name: "Rahul Kumar", initials: "RK", color: "#6C63FF", role: "SWE @ Google", skills: ["DSA", "FAANG Prep", "System Design"], rating: "⭐ 5.0" },
];

// ========== RENDER FUNCTIONS ==========
function renderAlumni(data) {
  const grid = document.getElementById('alumniGrid');
  if (!grid) return;
  grid.innerHTML = data.map(a => `
    <div class="alumni-card">
      <div class="alumni-avatar" style="background:${a.color}">${a.name.split(' ').map(n=>n[0]).join('')}</div>
      <h4>${a.name}</h4>
      <p class="alumni-role">${a.role}</p>
      <p style="font-size:0.78rem;color:#9CA3AF;margin-bottom:8px">Batch of ${a.batch} ${a.mentor ? '· 🟢 Open to Mentor' : ''}</p>
      <div class="alumni-tags">${a.tags.map(t=>`<span class="alumni-tag">${t}</span>`).join('')}</div>
      <div class="alumni-card-actions">
        <button class="btn-sm primary" onclick="alert('Connection request sent to ${a.name}! 🤝')">Connect</button>
        ${a.mentor ? `<button class="btn-sm secondary" onclick="openModal('mentorModal')">Request Mentor</button>` : `<button class="btn-sm secondary" onclick="alert('Message sent to ${a.name}! 💬')">Message</button>`}
      </div>
    </div>
  `).join('');
}

function filterAlumni() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const batch = document.getElementById('batchFilter').value;
  const industry = document.getElementById('industryFilter').value;
  const location = document.getElementById('locationFilter').value;

  const filtered = alumniData.filter(a => {
    const matchSearch = !search || a.name.toLowerCase().includes(search) || a.role.toLowerCase().includes(search) || a.tags.some(t => t.toLowerCase().includes(search));
    const matchBatch = !batch || a.batch === batch;
    const matchIndustry = !industry || a.industry === industry;
    const matchLocation = !location || a.location === location;
    return matchSearch && matchBatch && matchIndustry && matchLocation;
  });
  renderAlumni(filtered);
}

function renderJobs() {
  const grid = document.getElementById('jobsGrid');
  if (!grid) return;
  grid.innerHTML = jobsData.map(j => `
    <div class="job-card">
      <div class="job-header">
        <div class="job-logo">${j.logo}</div>
        <div>
          <div class="job-title">${j.title}</div>
          <div class="job-company">${j.company}</div>
        </div>
      </div>
      <span class="job-badge ${j.badge}">${j.badgeText}</span>
      <div class="job-meta">
        <span>📍 ${j.location.replace('📍 ','').replace('🌐 ','')}</span>
        <span>💰 ${j.salary}</span>
      </div>
      <div class="job-footer">
        <span class="posted-by">${j.postedBy}</span>
        <button class="btn-sm primary" onclick="alert('Applied successfully! Good luck 🎯')">Apply</button>
      </div>
    </div>
  `).join('');
}

function renderEvents() {
  const grid = document.getElementById('eventsGrid');
  if (!grid) return;
  grid.innerHTML = eventsData.map(e => `
    <div class="event-card">
      <div class="event-banner" style="background:${e.bg}">
        ${e.emoji}
        <span class="event-date-badge">📅 ${e.date}</span>
      </div>
      <div class="event-body">
        <h4>${e.title}</h4>
        <p>${e.desc}</p>
        <div class="event-footer">
          <span class="event-meta">📍 ${e.location}</span>
          <span class="rsvp-count">✅ ${e.rsvp}</span>
        </div>
        <button class="btn-sm primary" style="margin-top:14px;width:100%" onclick="document.getElementById('rsvpTitle').textContent='RSVP: ${e.title}';openModal('rsvpModal')">RSVP Now</button>
      </div>
    </div>
  `).join('');
}

function renderNewsFeed() {
  const feed = document.getElementById('newsFeed');
  if (!feed) return;
  feed.innerHTML = newsData.map(p => `
    <div class="news-post">
      <div class="post-header">
        <div class="post-avatar" style="background:${p.color}">${p.initials}</div>
        <div class="post-meta">
          <strong>${p.name}</strong>
          <span>${p.role}</span>
        </div>
      </div>
      <div class="post-body">${p.content}</div>
      <div class="post-actions">
        <button class="post-action" onclick="likePost(this)">👍 <span>${p.likes}</span></button>
        <button class="post-action" onclick="alert('Comments coming soon! 💬')">💬 ${p.comments} Comments</button>
        <button class="post-action" onclick="alert('Post shared! 🔗')">🔗 Share</button>
      </div>
    </div>
  `).join('');
}

function renderMentors() {
  const list = document.getElementById('mentorsList');
  if (!list) return;
  list.innerHTML = mentorsData.map(m => `
    <div class="mentor-card">
      <div class="mentor-avatar" style="background:${m.color}">${m.initials}</div>
      <div class="mentor-info">
        <strong>${m.name}</strong>
        <span>${m.role}</span>
        <div class="mentor-skills">${m.skills.map(s=>`<span class="mentor-skill">${s}</span>`).join('')}</div>
      </div>
      <div>
        <div class="mentor-rating">${m.rating}</div>
        <button class="btn-sm primary" style="margin-top:8px" onclick="openModal('mentorModal')">Book</button>
      </div>
    </div>
  `).join('');
}

// ========== MODAL ==========
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}
function switchModal(closeId, openId) {
  closeModal(closeId);
  setTimeout(() => openModal(openId), 150);
}
document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); });
});

// ========== NAVBAR SCROLL ==========
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// ========== HAMBURGER MENU ==========
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ========== LIKE ==========
function likePost(btn) {
  const span = btn.querySelector('span');
  const liked = btn.dataset.liked;
  if (liked) {
    span.textContent = parseInt(span.textContent) - 1;
    btn.dataset.liked = '';
    btn.style.color = '';
  } else {
    span.textContent = parseInt(span.textContent) + 1;
    btn.dataset.liked = '1';
    btn.style.color = '#6C63FF';
  }
}

// ========== DONATE ==========
function selectDonate(btn) {
  document.querySelectorAll('.donate-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ========== SCROLL HELPER ==========
function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  renderAlumni(alumniData);
  renderJobs();
  renderEvents();
  renderNewsFeed();
  renderMentors();
});
