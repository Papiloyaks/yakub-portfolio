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
    title: "Wiring Paystack Into a Full-Stack Store",
    excerpt: "Notes from building B-Diva's Hair — handling payment initialization, webhook verification, and keeping order state in sync with MongoDB.",
    date: 'Jan 2026',
    readTime: '5 min read',
    tag: 'Payments',
  },
  {
    title: "Debugging an AuthContext That Wouldn't Unwrap",
    excerpt: "A real bug from NaboHub: the API response shape didn't match what the frontend expected, and how I tracked it down.",
    date: 'Dec 2025',
    readTime: '4 min read',
    tag: 'Debugging',
  },
  {
    title: "Why I Chose Groq Over OpenAI for a Content Engine",
    excerpt: "Speed and cost trade-offs from building an AI landing page generator meant to run at TikTok scale.",
    date: 'Nov 2025',
    readTime: '6 min read',
    tag: 'AI',
  },
  {
    title: "From First Line of Code to Shipping AI Products",
    excerpt: "A build log walkthrough — 2022 to now — of the stack changes and lessons behind each stage of getting here.",
    date: 'Oct 2025',
    readTime: '7 min read',
    tag: 'Journey',
  },
]

export const techMarquee = ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Framer Motion', 'Vite', 'Groq', 'OpenAI', 'Paystack', 'Cloudinary', 'Git']

export const projects = [
  {
    name: "B-Diva's Hair",
    tag: 'E-commerce · Full Stack',
    desc: 'A full-stack luxury hair e-commerce platform built for the Nigerian market, complete with an admin dashboard and Paystack payments.',
    stack: ['React', 'Node.js', 'MongoDB', 'Paystack'],
    link: 'https://your-live-url-or-github-repo.com', // <- replace with real link
  },
  {
    name: 'NaboHub',
    tag: 'Marketplace · Full Stack',
    desc: 'A Nigerian community service marketplace connecting people to trusted local help — built on a React/Vite frontend and a Node/Express/MongoDB backend.',
    stack: ['React', 'Vite', 'Tailwind', 'Express'],
    link: 'https://your-live-url-or-github-repo.com', // <- replace with real link
  },
  {
    name: 'AI Landing Page Generator',
    tag: 'AI SaaS · Content Engine',
    desc: 'An AI-powered landing page generator built as both a viral content engine and a client-acquisition funnel, running on Groq for fast, free inference.',
    stack: ['React', 'Groq API', 'Node.js'],
    link: 'https://your-live-url-or-github-repo.com', // <- replace with real link
  },
  {
    name: 'Adire Couture',
    tag: 'Brand Site · Next.js',
    desc: 'A luxury Nigerian menswear tailor site with a refined editorial feel — custom typography, gold accents, and a Next.js App Router build.',
    stack: ['Next.js', 'App Router'],
    link: 'https://your-live-url-or-github-repo.com', // <- replace with real link
  },
  {
    name: 'Coming Soon',
    tag: 'HTML · CSS · Tailwind',
    desc: 'A new project built with plain HTML, CSS and Tailwind — details coming soon.',
    stack: ['HTML', 'CSS', 'Tailwind'],
    link: null,
  },
  {
    name: 'Coming Soon',
    tag: 'New Project',
    desc: 'Another project slot, ready for whatever you build next.',
    stack: ['TBD'],
    link: null,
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
