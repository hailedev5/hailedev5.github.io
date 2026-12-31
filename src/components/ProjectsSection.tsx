import {
  ArrowUpRight,
  ExternalLink,
  GitFork,
  RefreshCw,
  Search,
  Star,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ContactLogo } from './ContactLogos';
import { ScrollReveal } from './ScrollReveal';

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  topics?: string[];
  updated_at: string;
}

interface ProjectsSectionProps {
  onRepoCountChange: (count: number) => void;
}

type SortMode = 'best' | 'stars' | 'updated';

const GITHUB_USER = 'hailedev5';
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`;

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

function formatRepoTitle(name: string): string {
  return name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function ProjectsSection({ onRepoCountChange }: ProjectsSectionProps) {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [languageFilter, setLanguageFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortMode, setSortMode] = useState<SortMode>('best');
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);

  const fetchRepos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(GITHUB_API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
      });

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error('GitHub API rate limit reached. You can browse all repositories directly on GitHub below.');
        }
        throw new Error(`Unable to reach GitHub right now (${response.status}).`);
      }

      const data: GitHubRepo[] = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Unexpected response from GitHub.');
      }

      const ownRepos = data.filter((repo) => !repo.fork);
      const listToUse = ownRepos.length > 0 ? ownRepos : data;
      setRepos(listToUse);
      onRepoCountChange(listToUse.length);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Could not load repositories from GitHub.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [onRepoCountChange]);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  useEffect(() => {
    if (!selectedRepo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedRepo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedRepo]);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    repos.forEach((r) => {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    });
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang]) => lang);
    return ['All', ...sorted];
  }, [repos]);

  const displayedRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = repos.filter((repo) => {
      const matchesLang = languageFilter === 'All' || repo.language === languageFilter;
      const matchesQuery =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        (repo.description && repo.description.toLowerCase().includes(q)) ||
        (repo.language && repo.language.toLowerCase().includes(q));
      return matchesLang && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sortMode === 'stars') {
        return b.stargazers_count - a.stargazers_count || b.updated_at.localeCompare(a.updated_at);
      }
      if (sortMode === 'updated') {
        return b.updated_at.localeCompare(a.updated_at);
      }
      // Best match: stars + description + live homepage bonus + recency
      const score = (r: GitHubRepo) =>
        r.stargazers_count * 10 +
        (r.homepage ? 6 : 0) +
        (r.description ? 4 : 0) +
        r.forks_count * 3;
      return score(b) - score(a) || b.updated_at.localeCompare(a.updated_at);
    });
  }, [repos, languageFilter, searchQuery, sortMode]);

  return (
    <section id="projects" className="relative z-10 border-t border-[#13365a]/60 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal variant="up">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-cyan-300">03. Live GitHub Showcase</p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0faff] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Best Projects from github.com/hailedev5
              </h2>
              <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[#95b9cb] sm:text-base">
                Pulled live from my public GitHub repositories and ranked by impact, stars, live
                deployments, and recent activity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={fetchRepos}
                disabled={loading}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#194875] bg-[#06172c] px-3.5 py-2 text-xs font-medium text-[#cbe8f5] transition-colors hover:border-cyan-400/60 hover:text-cyan-200 disabled:opacity-60"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <a
                href={`https://github.com/${GITHUB_USER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0b2644] px-4 py-2 text-xs font-medium text-cyan-200 transition-colors hover:bg-[#10365c]"
              >
                <ContactLogo type="github" className="h-4 w-4" />
                Visit GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Filters & sorting bar */}
        {!loading && !error && repos.length > 0 && (
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#13365a] bg-[#051121]/85 p-1">
              {languages.map((lang) => {
                const active = languageFilter === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguageFilter(lang)}
                    className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-cyan-400/18 text-cyan-200 ring-1 ring-inset ring-cyan-400/40'
                        : 'text-[#89aec1] hover:text-[#e6f6fc]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b98bc]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search repos..."
                  aria-label="Search GitHub repositories"
                  className="min-h-[38px] w-44 rounded-lg border border-[#17436c] bg-[#06172c] pl-8 pr-3 text-xs text-[#e6f6fc] placeholder:text-[#5c86aa] focus:border-cyan-400 focus:outline-none sm:w-52"
                />
              </div>

              <div className="flex items-center gap-2 text-xs text-[#8cb1c4]">
                <label htmlFor="repo-sort" className="whitespace-nowrap">
                  Sort
                </label>
                <select
                  id="repo-sort"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="min-h-[38px] rounded-lg border border-[#17436c] bg-[#06172c] px-3 py-1.5 text-xs font-medium text-[#e6f6fc] focus:border-cyan-400"
                >
                  <option value="best">Best Match</option>
                  <option value="stars">Most Stars</option>
                  <option value="updated">Recently Updated</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Loading skeleton state */}
        {loading && (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#13365a] bg-[#061426]/80 p-6"
              >
                <div className="skeleton-shimmer h-3 w-28 rounded" />
                <div className="skeleton-shimmer mt-4 h-6 w-3/4 rounded" />
                <div className="skeleton-shimmer mt-3 h-4 w-full rounded" />
                <div className="skeleton-shimmer mt-2 h-4 w-4/5 rounded" />
                <div className="skeleton-shimmer mt-6 h-4 w-32 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Error / rate-limit fallback (honest — never fakes repos) */}
        {!loading && error && (
          <ScrollReveal variant="zoom">
            <div className="mt-8 rounded-2xl border border-[#1a4d7c] bg-[#061529]/85 p-8 text-center">
              <p className="font-display text-lg font-semibold text-[#eaf8fe]">
                Live GitHub Sync Paused
              </p>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#96b9cc]">
                {error}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`https://github.com/${GITHUB_USER}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2 text-sm font-semibold text-[#020d1a] transition-colors hover:bg-cyan-300"
                >
                  Browse github.com/hailedev5
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="https://hailedev5.github.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#194875] px-5 py-2 text-sm font-medium text-[#d2edf8] transition-colors hover:border-cyan-400/60"
                >
                  Open Live Site
                </a>
                <button
                  type="button"
                  onClick={fetchRepos}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#194875] px-5 py-2 text-sm font-medium text-cyan-300 transition-colors hover:border-cyan-400/60"
                >
                  Try Again
                </button>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Live Repositories Bento Grid */}
        {!loading && !error && displayedRepos.length === 0 && (
          <ScrollReveal variant="zoom">
            <div className="mt-8 rounded-2xl border border-[#13365a] bg-[#061426]/80 p-8 text-center">
              <p className="text-sm text-[#95b9cb]">
                No repositories match the selected filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setLanguageFilter('All');
                  setSearchQuery('');
                }}
                className="mt-3 text-sm font-medium text-cyan-300 hover:underline"
              >
                Show all repositories
              </button>
            </div>
          </ScrollReveal>
        )}

        {!loading && !error && displayedRepos.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {displayedRepos.slice(0, 9).map((repo, idx) => {
              const isLead = idx === 0 && displayedRepos.length >= 4;
              return (
                <ScrollReveal
                  key={repo.id}
                  variant={isLead ? 'left' : 'zoom'}
                  delay={(idx % 3) * 65}
                  className={isLead ? 'md:col-span-2' : ''}
                >
                  <article
                    onClick={() => setSelectedRepo(repo)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedRepo(repo);
                      }
                    }}
                    className="spotlight-card group flex h-full flex-col justify-between rounded-2xl border border-[#13365a] bg-[#061426]/82 p-6 text-left backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/55 hover:bg-[#09213b]/92"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-[#83a9bd]">
                        <div className="flex min-w-0 items-center gap-2 truncate">
                          <span>{repo.language || 'Code'}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">Updated {formatDate(repo.updated_at)}</span>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5d879d] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                      </div>

                      <h3
                        className={`mt-3 font-display font-semibold tracking-tight text-[#edf9fe] transition-colors group-hover:text-cyan-200 ${
                          isLead ? 'text-2xl' : 'text-lg'
                        }`}
                      >
                        {formatRepoTitle(repo.name)}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#97bbcd]">
                        {repo.description || 'Public repository authored by Hailemariam Tesfaye on GitHub.'}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#102e4d] pt-4 text-xs text-[#88aec1]">
                      <div className="flex items-center gap-4 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 text-cyan-400" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5 text-[#5c8fa8]" />
                          {repo.forks_count}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        {repo.homepage && (
                          <a
                            href={
                              repo.homepage.startsWith('http')
                                ? repo.homepage
                                : `https://${repo.homepage}`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="font-medium text-cyan-300 transition-colors hover:text-cyan-200 hover:underline"
                          >
                            Live Demo
                          </a>
                        )}
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="font-medium text-[#cfeaf6] transition-colors hover:text-cyan-300 hover:underline"
                        >
                          Source
                        </a>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Unobstructed Repository Detail Modal */}
      {selectedRepo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="repo-modal-title"
          onClick={() => setSelectedRepo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020609]/82 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-[#1c5488] bg-[#061529] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-cyan-300">
                  {selectedRepo.language || 'Repository'}
                  <span className="mx-1.5 text-[#2d5a70]" aria-hidden="true">
                    ·
                  </span>
                  Updated {formatDate(selectedRepo.updated_at)}
                </p>
                <h3
                  id="repo-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#f0faff]"
                >
                  {formatRepoTitle(selectedRepo.name)}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedRepo(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#184672] text-[#9ec2d4] transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#a8c8d8]">
              {selectedRepo.description || 'Explore the source code, architecture, and commit history directly on GitHub.'}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-[#13365a] py-4 text-sm text-[#c8e5f2] tabular-nums">
              <span className="inline-flex items-center gap-2">
                <Star className="h-4 w-4 text-cyan-400" />
                {selectedRepo.stargazers_count} stars
              </span>
              <span className="inline-flex items-center gap-2">
                <GitFork className="h-4 w-4 text-cyan-400" />
                {selectedRepo.forks_count} forks
              </span>
              <span className="font-mono text-xs text-[#83a9bd]">{selectedRepo.full_name}</span>
            </div>

            {selectedRepo.topics && selectedRepo.topics.length > 0 && (
              <p className="mt-4 text-xs text-[#84abbf]">
                Topics: {selectedRepo.topics.join(' · ')}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={selectedRepo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2 text-sm font-semibold text-[#020d1a] transition-colors hover:bg-cyan-300"
              >
                Open on GitHub
                <ExternalLink className="h-4 w-4" />
              </a>
              {selectedRepo.homepage && (
                <a
                  href={
                    selectedRepo.homepage.startsWith('http')
                      ? selectedRepo.homepage
                      : `https://${selectedRepo.homepage}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#194875] px-5 py-2 text-sm font-medium text-cyan-200 transition-colors hover:border-cyan-400/60"
                >
                  Open Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
