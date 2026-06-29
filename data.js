// ========== MOCK DATA (window-level, used by React components in app.jsx) ==========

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
  { logo: "🔷", company: "Google", title: "Software Engineer II", location: "Bangalore", salary: "₹35-45 LPA", badge: "badge-full", badgeText: "Full-time", postedBy: "Posted by Rahul Kumar (Batch '19)" },
  { logo: "🟦", company: "Microsoft", title: "Product Manager Intern", location: "Hyderabad", salary: "₹80K/month", badge: "badge-intern", badgeText: "Internship", postedBy: "Posted by Ananya Patel (Batch '21)" },
  { logo: "🚀", company: "PayNext (Startup)", title: "Full Stack Developer", location: "Remote", salary: "₹20-28 LPA", badge: "badge-remote", badgeText: "Remote", postedBy: "Posted by Siddharth Mehta (Batch '18)" },
  { logo: "🟠", company: "Amazon", title: "Cloud Solutions Architect", location: "USA", salary: "$160K+", badge: "badge-full", badgeText: "Full-time", postedBy: "Posted by Priya Sharma (Batch '17)" },
  { logo: "📊", company: "Goldman Sachs", title: "Quantitative Analyst", location: "London", salary: "£80-100K", badge: "badge-contract", badgeText: "Contract", postedBy: "Posted by Arjun Singh (Batch '20)" },
  { logo: "🤖", company: "OpenAI", title: "Research Intern – NLP", location: "Remote", salary: "$8,000/month", badge: "badge-intern", badgeText: "Internship", postedBy: "Posted by Kavya Reddy (Batch '22)" },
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
  { name: "Rohan Gupta", initials: "RG", color: "#8B5CF6", role: "Co-Founder @ EduTech India · 5h ago", content: "Excited to announce that EduTech India just closed our Series A — $5M raised! This journey started with a late-night conversation at our college alumni meetup. Next stop: empowering 1 million students. 💡", likes: 528, comments: 93 },
  { name: "Kavya Reddy", initials: "KR", color: "#0EA5E9", role: "ML Engineer @ OpenAI · 1d ago", content: "Just published my first paper in Nature — research on reasoning in large language models. Years of work, countless rejections, but this alumni network kept me going. DMs open for anyone exploring AI research!", likes: 1204, comments: 156 },
  { name: "Vikram Nair", initials: "VN", color: "#14B8A6", role: "Professor @ IIT Delhi · 2d ago", content: "Applications open for the Alumni Scholarship Fund 2024! We're awarding ₹50,000 each to 20 deserving students, entirely funded by our alumni community. Please share with anyone who might benefit. 🎓 #GiveBack", likes: 445, comments: 62 },
];

const mentorsData = [
  { name: "Priya Sharma", initials: "PS", color: "#FFA500", role: "VP Engineering @ Amazon", skills: ["Leadership", "Cloud", "Career Growth"], rating: "⭐ 4.9" },
  { name: "Siddharth Mehta", initials: "SM", color: "#43D9A2", role: "Startup Founder", skills: ["Entrepreneurship", "Fundraising", "Product"], rating: "⭐ 4.8" },
  { name: "Vikram Nair", initials: "VN", color: "#14B8A6", role: "Professor @ IIT Delhi", skills: ["Research", "PhD Prep", "Academia"], rating: "⭐ 4.9" },
  { name: "Rahul Kumar", initials: "RK", color: "#6C63FF", role: "SWE @ Google", skills: ["DSA", "FAANG Prep", "System Design"], rating: "⭐ 5.0" },
];
