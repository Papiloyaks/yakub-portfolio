export const stats = [
  { value: 4, suffix: '+', label: 'Years Building' },
  { value: 12, suffix: '+', label: 'Projects Shipped' },
  { value: 8, suffix: '+', label: 'Happy Clients' },
  { value: 6, suffix: '+', label: 'Stacks Mastered' },
]

export const commitLog = [
  { date: '2022', hash: 'a1c9e02', msg: 'init: started web development', tag: 'origin' },
  { date: '2023', hash: 'f3b71de', msg: 'learn(react): shipped first React apps', tag: 'frontend' },
  { date: '2024', hash: '9d02aa1', msg: 'feat(backend): Node, Express, MongoDB in production', tag: 'backend' },
  { date: '2025', hash: 'c77e440', msg: 'feat(fullstack): auth, payments, dashboards live', tag: 'fullstack' },
  { date: '2026', hash: '5e18b6f', msg: 'feat(ai): shipping AI-powered SaaS & teaching others', tag: 'ai + saas' },
]

export const skills = {
  Frontend: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Vite', 'HTML5 / CSS3'],
  Backend: ['Node.js', 'Express', 'MongoDB', 'JWT Auth', 'REST APIs', 'Cloudinary'],
  'AI & SaaS': ['Groq / Llama', 'Gemini API', 'OpenAI API', 'Prompt Engineering', 'AI Automation'],
  Tools: ['Git & GitHub', 'Vercel', 'Render', 'Paystack', 'Stripe', 'Postman'],
}


export const blogPosts = [
  {
    title: "Building a Multi-Category Store with Redux Toolkit",
    excerpt: "Notes from shopping.co structuring cart and product state across gadgets and clothing categories, backed by a Node/Express/MongoDB API.",
    date: 'Jan 2026',
    readTime: '5 min read',
    tag: 'E-commerce',
  },
  {
    title: "Wiring Google Maps Into a Real Estate Listing Flow",
    excerpt: "A real integration from Yem Realty: pinning property locations on an interactive map and keeping listing data in sync with the backend.",
    date: 'Dec 2025',
    readTime: '4 min read',
    tag: 'Integration',
  },
  {
    title: "Consuming a Third-Party API End to End with Axios",
    excerpt: "How CineView pulls live movie and TV data from The Movie Database request structure, error handling, and rendering real-time results.",
    date: 'Nov 2025',
    readTime: '6 min read',
    tag: 'API',
  },
  {
    title: "When You Don't Need a Framework",
    excerpt: "Why AI Lucky Foundation was built with plain HTML, CSS, and Tailwind instead of React and when going framework-free is the right call.",
    date: 'Oct 2025',
    readTime: '5 min read',
    tag: 'Fundamentals',
  },
]

export const techMarquee = ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Framer Motion', 'Vite', 'Groq', 'OpenAI', 'Paystack', 'Cloudinary', 'Git']

export const projects = [
 {
  name: 'shopping.co',
  tag: 'E-commerce · Full Stack',
  desc: 'A full-stack shopping platform spanning multiple categories gadgets and clothing alike with product search, cart, and a Node/Express/MongoDB backend powering it end to end.',
  stack: ['React', 'Node.js', 'Express', 'MongoDB'],
  link: 'https://e-commerce-kappa-three.vercel.app',
},
{
  name: 'Yem Realty',
  tag: 'Real Estate · Full Stack',
  desc: 'A real estate platform for discovering properties in Ibadan, Nigeria — with a dedicated buyer/realtor onboarding flow, Google Maps property locations, and a Node/Express/MongoDB backend behind it.',
  stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Google Maps API', 'Redux Toolkit'],
  link: 'https://yem-realty.vercel.app',
},
  {
    name: 'AI Landing Page Generator',
    tag: 'AI SaaS · Content Engine',
    desc: 'An AI-powered landing page generator built as both a viral content engine and a client-acquisition funnel, running on Groq for fast, free inference.',
    stack: ['React', 'Groq API', 'Node.js'],
    link: 'https://landing-generator-bice-beta.vercel.app/', // <- replace with real link
  },
 {
  name: 'Bistro Bliss',
  tag: 'Restaurant Site · React',
  desc: 'A restaurant booking and menu site with a warm, editorial food-photography feel home, menu, blog, and table booking all built out as separate pages.',
  stack: ['React', 'Vite', 'Tailwind CSS', 'React Router'],
  link: 'https://food-website-sandy-phi.vercel.app',
},
 {
  name: 'AI Lucky Foundation',
  tag: 'Nonprofit Site · HTML/CSS',
  desc: "A multi-page nonprofit site for a foundation focused on community development, dropdown navigation, an image carousel hero, and a donation call-to-action, built with plain HTML, CSS, and Tailwind, no JavaScript framework needed.",
  stack: ['HTML5', 'CSS3', 'Tailwind CSS'],
  link: 'https://papiloyaks.github.io/A.I-Lucky-Foundation/',
},
 {
  name: 'CineView',
  tag: 'Entertainment · Full Stack API',
  desc: 'A movie and TV discovery app pulling live, up-to-date data from The Movie Database (TMDB) API browse trending titles, view posters, and get full details end-to-end from a real third-party endpoint.',
  stack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Axios', 'TMDB API'],
  link: 'https://entertain-q5v6.onrender.com/',
},
]

export const services = [
  { title: 'Website Development', desc: 'Fast, modern, responsive sites built to convert visitors into customers.' },
  { title: 'E-Commerce Platforms', desc: 'Full storefronts with payments, inventory, and admin dashboards.' },
  { title: 'AI Automation', desc: 'AI-powered tools and chatbots that save your business hours every week.' },
  { title: 'Dashboards & Internal Tools', desc: 'Custom admin panels and internal software for your team.' },
  { title: 'API Development', desc: 'Secure, well-documented REST APIs that power your product.' },
  { title: 'Ongoing Maintenance', desc: 'Ongoing support so your site stays fast, secure, and up to date.' },
]

export const experience = [
  {
    role: 'Freelance Full Stack Developer',
    period: '2023 — Present',
    points: [
      'Designed and shipped full-stack web apps for Nigerian businesses end to end',
      'Built secure REST APIs with authentication, payments, and file storage',
      'Delivered admin dashboards for e-commerce and marketplace clients',
      'Integrated AI APIs (Groq, Gemini, OpenAI) into production SaaS tools',
    ],
  },
]

export const courses = [
  { title: 'Web Development for Beginners', level: 'Beginner', duration: '4 weeks', students: '—', summary: 'HTML, CSS and JavaScript fundamentals — go from zero to your first live site.' },
  { title: 'React Masterclass', level: 'Intermediate', duration: '6 weeks', students: '—', summary: 'Component architecture, hooks, and state management, building real projects.' },
  { title: 'Full Stack Bootcamp', level: 'Advanced', duration: '10 weeks', students: '—', summary: 'React, Node, Express and MongoDB — ship a complete full-stack app.' },
  { title: 'AI Development Course', level: 'Advanced', duration: '5 weeks', students: '—', summary: 'Integrate OpenAI, Gemini and Groq into real products and SaaS tools.' },
]

export const testimonials = [
  { quote: 'Delivered our store ahead of schedule and it just works — payments, admin panel, everything.', name: 'E-commerce Client', role: "B-Diva's Hair" },
  { quote: 'Clear communication from start to finish, and the final build matched exactly what we discussed.', name: 'Marketplace Client', role: 'NaboHub' },
  { quote: 'Understood the assignment on brand feel immediately — the site looks and feels premium.', name: 'Brand Client', role: 'Adire Couture' },
]
