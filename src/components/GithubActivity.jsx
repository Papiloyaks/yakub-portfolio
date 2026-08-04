import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiUsers, FiStar } from 'react-icons/fi'

// Swap this for your real GitHub username when ready
const GITHUB_USERNAME = 'your-github-username'

export default function GithubActivity() {
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [error, setError] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`),
        ])
        if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API error')
        setUser(await userRes.json())
        setRepos(await reposRes.json())
      } catch {
        setError(true)
      }
    }
    load()
  }, [])

  if (error) return null // fail silently rather than show a broken section

  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <p className="mono mb-4 text-xs uppercase tracking-[0.3em] text-teal">Open Source</p>
          <h2 className="display text-3xl font-semibold text-parchment sm:text-4xl">
            GitHub activity
          </h2>
        </div>

        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 flex flex-wrap items-center gap-6 rounded-xl border border-ink-line bg-ink-soft p-6"
          >
            <img src={user.avatar_url} alt={user.login} className="h-16 w-16 rounded-full border border-ink-line" />
            <div className="mono flex flex-wrap gap-6 text-sm text-parchment-dim">
              <span className="flex items-center gap-2"><FiGithub /> {user.public_repos} repos</span>
              <span className="flex items-center gap-2"><FiUsers /> {user.followers} followers</span>
            </div>
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mono ml-auto rounded-full border border-amber px-4 py-2 text-xs uppercase tracking-widest text-amber hover:bg-amber hover:text-ink"
            >
              View Profile
            </a>
          </motion.div>
        )}

        {/* Contribution graph (public, no API key needed) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 overflow-x-auto rounded-xl border border-ink-line bg-ink-soft p-6"
        >
          <img
            src={`https://ghchart.rshah.org/f2b84b/${GITHUB_USERNAME}`}
            alt="GitHub contribution graph"
            className="min-w-150"
          />
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, i) => (
            <motion.a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-ink-line p-5 transition-colors hover:border-amber/50 hover:bg-ink-soft/50"
            >
              <h3 className="display text-sm font-semibold text-parchment">{repo.name}</h3>
              <p className="mt-1 text-xs text-parchment-dim line-clamp-2">
                {repo.description || 'No description yet'}
              </p>
              <div className="mono mt-3 flex items-center gap-3 text-[11px] text-slate">
                {repo.language && <span>{repo.language}</span>}
                <span className="flex items-center gap-1"><FiStar size={11} /> {repo.stargazers_count}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};