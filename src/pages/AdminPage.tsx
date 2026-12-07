import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CalendarDays,
  ChevronRight,
  CreditCard,
  Flag,
  History,
  Lightbulb,
  LogOut,
  Menu,
  PersonStanding,
  RefreshCw,
  Settings,
  Sparkles,
  Target,
  Coins,
  TrendingUp,
  Users,
  Verified,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import * as api from '../services/api';
import type { ApiAdminStats } from '../types/quiz';


type Metric = 'users' | 'quizzes' | 'both';

const iconClass = 'shrink-0';

const formatMetric = (value: number | undefined): string =>
  value === undefined ? '—' : value.toLocaleString();

const Sparkline: React.FC<{ color: string; path: string }> = ({ color, path }) => (
  <svg className="h-6 w-20" fill="none" viewBox="0 0 80 24" aria-hidden="true">
    <path d={path} stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
  </svg>
);

const MetricIcon: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = ''
}) => (
  <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${className}`}>
    {children}
  </div>
);

const AdminPage: React.FC = () => {
  const { user, logout, uiLanguage, getErrorMessage } = useApp();
  const navigate = useNavigate();
  const [metric, setMetric] = useState<Metric>('both');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stats, setStats] = useState<ApiAdminStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError(null);
    try {
      setStats(await api.getAdminStats(uiLanguage));
    } catch (error) {
      setStatsError(getErrorMessage(error));
    } finally {
      setStatsLoading(false);
    }
  }, [getErrorMessage, uiLanguage]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadStats();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadStats]);

  const handleSignOut = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const switchMetric = (nextMetric: Metric) => setMetric(nextMetric);

  return (
    <div className="fixed inset-0 z-[100] overflow-auto bg-[var(--bg-canvas)] text-[var(--text-main)]">
      <aside className="fixed left-0 top-0 z-50 flex h-full w-[248px] flex-col justify-between border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] max-md:hidden">
        <div className="flex flex-col">
          <div className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-sidebar)] px-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-white shadow-sm">
                <Sparkles size={20} className="text-[var(--primary)]" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-semibold leading-none tracking-tight">QuizClash</span>
                <span className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Admin Console</span>
              </div>
            </div>
          </div>

          <nav className="flex flex-col gap-1 p-3" aria-label="Admin navigation">
            <a className="flex items-center gap-3 rounded-r-lg border-l-[3px] border-[var(--primary)] bg-[var(--bg-subtle)] px-3 py-2 font-medium text-[var(--primary)]" href="#overview" aria-current="page">
              <BarChart3 size={20} className={iconClass} aria-hidden="true" />
              <span className="text-[13px]">Overview</span>
            </a>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)]" href="#users">
              <Users size={20} className={iconClass} aria-hidden="true" />
              <span className="text-[13px]">Users</span>
            </a>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)]" href="#payments">
              <CreditCard size={20} className={iconClass} aria-hidden="true" />
              <span className="text-[13px]">Payments</span>
            </a>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)]" href="#reports-and-support">
              <Flag size={20} className={iconClass} aria-hidden="true" />
              <span className="text-[13px]">Reports &amp; Support</span>
            </a>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)]" href="#system-settings">
              <Settings size={20} className={iconClass} aria-hidden="true" />
              <span className="text-[13px]">System Settings</span>
            </a>
          </nav>
        </div>

        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-sidebar)] p-3">
          <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-white p-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-bold text-white">DW</div>
              <div className="flex flex-col">
                <span className="text-[13px] font-semibold leading-tight">Admin</span>
                <span className="font-mono text-xs leading-tight text-[var(--text-muted)]">{user?.email ?? 'Web Developer'}</span>
              </div>
            </div>
            <button className="rounded p-1 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--danger-text)]" title="Sign Out" type="button" aria-label="Sign out" onClick={() => void handleSignOut()}>
              <LogOut size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button className="absolute inset-0 bg-black/20" type="button" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative flex h-full w-[248px] flex-col justify-between border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)]">
            <div className="flex flex-col">
              <div className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] px-4">
                <span className="text-base font-semibold">QuizClash</span>
                <button className="rounded p-1 text-[var(--text-muted)]" type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu"><X size={20} /></button>
              </div>
              <nav className="flex flex-col gap-1 p-3" aria-label="Mobile admin navigation">
                {['Overview', 'Users', 'Payments', 'Reports & Support', 'System Settings'].map((item, index) => (
                  <a key={item} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] ${index === 0 ? 'border-l-[3px] border-[var(--primary)] bg-[var(--bg-subtle)] font-medium text-[var(--primary)]' : 'text-[var(--text-muted)]'}`} href={index === 0 ? '#overview' : `#${item.toLowerCase().replaceAll(' ', '-').replace('&', 'and')}`} onClick={() => setMobileMenuOpen(false)}>
                    {index === 0 ? <BarChart3 size={20} /> : index === 1 ? <Users size={20} /> : index === 2 ? <CreditCard size={20} /> : index === 3 ? <Flag size={20} /> : <Settings size={20} />}
                    <span>{item}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      )}

      <div className="pl-[248px] max-md:pl-0">
        <header className="fixed left-[248px] right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-[var(--border-subtle)] bg-white px-6 max-md:left-0 max-md:px-4">
          <div className="flex items-center gap-4">
            <button className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] md:hidden" type="button" aria-label="Open menu" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={22} />
            </button>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <span>QuizClash</span>
                <ChevronRight size={12} />
                <span className="font-medium text-[var(--primary)]">Overview</span>
              </div>
              <h1 className="text-base font-semibold leading-tight">Overview</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden h-9 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 sm:flex">
              <CalendarDays size={18} className="text-[var(--text-muted)]" aria-hidden="true" />
              <select className="cursor-pointer bg-transparent text-[13px] text-[var(--text-main)] outline-none" defaultValue="Last 30 days" aria-label="Date range">
                <option>Last 30 days</option>
                <option>Last 7 days</option>
                <option>Last 90 days</option>
                <option>Year to date</option>
              </select>
            </div>
            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-white text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)]" title="Refresh Data" type="button" aria-label="Refresh data" onClick={() => void loadStats()} disabled={statsLoading}>
              <RefreshCw size={18} />
            </button>
            <div className="mx-0.5 h-6 w-px bg-[var(--border-subtle)]" />
            <div className="flex items-center gap-2 pl-0.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)]"><PersonStanding size={18} className="text-white" /></div>
              <span className="hidden text-[13px] font-medium lg:inline-block">{user?.display_name || user?.email || 'Admin'}</span>
            </div>
          </div>
        </header>

        <main id="overview" className="min-h-screen bg-[var(--bg-canvas)] pt-16">
          <div className="mx-auto w-full max-w-[1440px] p-6 max-md:p-4">
            <div className="flex w-full flex-col gap-6">
              <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--bg-elevated)] p-3 shadow-sm">
                <div className="flex items-center gap-4 max-md:flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--secondary)] opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--secondary)]" /></span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wide">Engine v4.12 Live</span>
                  </div>
                  <div className="hidden h-3.5 w-px bg-[var(--border-subtle)] sm:block" />
                  <div className="flex items-center gap-2 text-[13px] text-[var(--text-muted)]"><span>Active Clash Rooms:</span><span className="font-mono font-semibold text-[var(--text-main)]">428</span></div>
                  <div className="hidden h-3.5 w-px bg-[var(--border-subtle)] md:block" />
                  <div className="hidden items-center gap-2 text-[13px] text-[var(--text-muted)] md:flex"><span>Global P99 Latency:</span><span className="font-mono font-semibold text-[var(--text-main)]">34ms</span></div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 font-mono text-xs text-[var(--text-muted)]"><span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />Sync auto-refresh: 15s</span>
              </div>

              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Overview metrics">
                <div className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md"><div><div className="mb-3 flex items-center justify-between"><span className="text-[13px] font-medium text-[var(--text-muted)]">Total Users</span><MetricIcon className="bg-[var(--bg-subtle)] text-[var(--primary)]"><Users size={20} /></MetricIcon></div><span className="text-[32px] font-bold tracking-tight">{statsLoading ? '…' : formatMetric(stats?.total_users)}</span></div><div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2"><div className="flex items-center gap-1 text-xs font-semibold text-[var(--secondary)]"><TrendingUp size={15} /><span className="font-normal text-[var(--text-muted)]">database total</span></div><Sparkline color="var(--primary)" path="M2 19 L16 16 L30 18 L44 11 L58 13 L72 5 L78 6" /></div></div>
                <div className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md"><div><div className="mb-3 flex items-center justify-between"><span className="text-[13px] font-medium text-[var(--text-muted)]">Active Users</span><MetricIcon className="bg-[var(--bg-elevated)] text-[var(--secondary)]"><Activity size={20} /></MetricIcon></div><span className="text-[32px] font-bold tracking-tight">{statsLoading ? '…' : formatMetric(stats?.active_users)}</span></div><div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2"><div className="flex items-center gap-1 text-xs font-semibold text-[var(--secondary)]"><TrendingUp size={15} /><span className="font-normal text-[var(--text-muted)]">database active flag</span></div><Sparkline color="var(--secondary)" path="M2 20 L16 15 L28 17 L42 10 L56 12 L68 4 L78 5" /></div></div>
                <div className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md"><div><div className="mb-3 flex items-center justify-between"><span className="text-[13px] font-medium text-[var(--text-muted)]">Quizzes Generated</span><MetricIcon className="bg-[var(--bg-elevated)] text-[var(--primary)]"><Target size={20} /></MetricIcon></div><span className="text-[32px] font-bold tracking-tight">{statsLoading ? '…' : formatMetric(stats?.total_quizzes)}</span></div><div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2"><div className="flex items-center gap-1 text-xs font-semibold text-[var(--secondary)]"><TrendingUp size={15} /><span className="font-normal text-[var(--text-muted)]">database total</span></div><Sparkline color="var(--primary)" path="M2 22 L14 18 L28 19 L44 9 L58 11 L70 3 L78 2" /></div></div>
                <div className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md"><div><div className="mb-3 flex items-center justify-between"><span className="text-[13px] font-medium text-[var(--text-muted)]">Coin Revenue</span><MetricIcon className="bg-[#ffdbcc] text-[#7e3000]"><Coins size={20} /></MetricIcon></div><span className="text-[32px] font-bold tracking-tight">—</span></div><div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2"><div className="flex items-center gap-1 text-xs font-semibold text-[var(--secondary)]"><TrendingUp size={15} /><span className="font-normal text-[var(--text-muted)]">payment data not in backend</span></div><Sparkline color="#7e3000" path="M2 18 L16 17 L32 12 L44 14 L58 7 L70 5 L78 2" /></div></div>
              </section>

              {statsError && (
                <div role="alert" className="flex items-center justify-between gap-3 rounded-lg border border-[#ffdad6] bg-[#fff5f4] px-4 py-3 text-sm text-[#93000a]">
                  <span>{statsError}</span>
                  <button className="font-semibold underline" type="button" onClick={() => void loadStats()}>Retry</button>
                </div>
              )}

              <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="flex flex-col justify-between rounded-xl bg-white p-6 shadow-sm lg:col-span-8">
                  <div><div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 className="text-base font-semibold">Platform Activity</h2><p className="mt-0.5 text-[13px] text-[var(--text-muted)]">Daily active users and quiz generation volume across current cohort.</p></div><div className="inline-flex self-start rounded-lg bg-[var(--bg-elevated)] p-0.5 sm:self-auto">{(['users', 'quizzes', 'both'] as Metric[]).map((item) => <button key={item} className={`rounded px-3 py-1 text-xs font-medium transition-colors ${metric === item ? 'bg-white text-[var(--primary)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`} id={`tab-${item}`} onClick={() => switchMetric(item)} type="button">{item[0].toUpperCase() + item.slice(1)}</button>)}</div></div>
                    <div className="relative flex h-[280px] w-full flex-col justify-between overflow-hidden rounded-lg bg-[var(--bg-elevated)] p-3">
                      <div className="pointer-events-none absolute inset-x-8 bottom-10 top-6 flex flex-col justify-between"><div className="flex w-full items-center justify-between"><span className="-ml-6 font-mono text-[11px] text-[var(--text-muted)]">1,500</span><div className="ml-2 h-px w-full bg-[var(--border-subtle)]" /></div><div className="flex w-full items-center justify-between"><span className="-ml-6 font-mono text-[11px] text-[var(--text-muted)]">1,000</span><div className="ml-2 h-px w-full bg-[var(--border-subtle)]" /></div><div className="flex w-full items-center justify-between"><span className="-ml-6 font-mono text-[11px] text-[var(--text-muted)]">500</span><div className="ml-2 h-px w-full bg-[var(--border-subtle)]" /></div><div className="flex w-full items-center justify-between"><span className="-ml-6 font-mono text-[11px] text-[var(--text-muted)]">0</span><div className="ml-2 h-px w-full bg-[var(--border-subtle)]" /></div></div>
                      <svg className="absolute inset-x-8 bottom-10 top-6 h-[calc(100%-4rem)] w-[calc(100%-4rem)] overflow-visible" preserveAspectRatio="none" viewBox="0 0 600 200" aria-label="Platform activity chart"><defs><linearGradient id="userGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" /><stop offset="100%" stopColor="#4f46e5" stopOpacity="0" /></linearGradient></defs><polygon fill="url(#userGradient)" opacity={metric === 'quizzes' ? 0.05 : 1} points="0,170 60,150 120,135 180,142 240,110 300,95 360,105 420,55 480,48 540,62 600,32 600,200 0,200" /><path d="M0,170 C40,155 80,140 120,135 C160,140 200,120 240,110 C280,100 320,110 360,105 C400,70 440,50 480,48 C520,60 560,40 600,32" fill="none" opacity={metric === 'quizzes' ? 0.15 : 1} stroke="#4f46e5" strokeLinecap="round" strokeWidth="3" /><path d="M0,185 C40,180 80,170 120,165 C160,168 200,155 240,148 C280,140 320,135 360,130 C400,115 440,108 480,105 C520,95 560,90 600,82" fill="none" opacity={metric === 'users' ? 0.15 : 1} stroke="#006591" strokeDasharray="4 3" strokeLinecap="round" strokeWidth="2.5" /><line stroke="#4f46e5" strokeDasharray="3 3" strokeOpacity="0.4" strokeWidth="1.5" x1="450" x2="450" y1="0" y2="200" /><circle cx="450" cy="52" fill="#4f46e5" r="5" stroke="#ffffff" strokeWidth="2" /><circle cx="450" cy="107" fill="#006591" r="4.5" stroke="#ffffff" strokeWidth="2" /></svg>
                      <div className="absolute left-[68%] top-5 -translate-x-1/2 rounded-lg bg-white p-2.5 shadow-md"><div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]"><CalendarDays size={13} className="text-[var(--primary)]" /><span>Nov 18, 2024</span></div><div className="mt-1 flex items-center gap-3 font-mono text-xs"><span className={`flex items-center gap-1 ${metric === 'quizzes' ? 'opacity-30' : ''}`}><span className="h-2 w-2 rounded-full bg-[var(--primary)]" /><strong>1,340</strong><span className="text-[10px] uppercase text-[var(--text-muted)]">usr</span></span><span className="text-[var(--border)]">|</span><span className={`flex items-center gap-1 ${metric === 'users' ? 'opacity-30' : ''}`}><span className="h-2 w-2 rounded-full bg-[#006591]" /><strong>412</strong><span className="text-[10px] uppercase text-[var(--text-muted)]">quiz</span></span></div></div>
                      <div className="z-0 mt-auto flex w-full justify-between pl-8 pr-2 pt-1 font-mono text-[11px] text-[var(--text-muted)]"><span>Oct 25</span><span>Nov 01</span><span>Nov 08</span><span>Nov 15</span><span className="font-semibold text-[var(--primary)]">Nov 18 (Peak)</span><span>Nov 22</span></div>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-2"><div className="flex items-center gap-4"><div className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-[var(--primary)]" /><span className="text-[13px] font-medium">Active Users</span></div><div className="flex items-center gap-2"><span className="h-1 w-3 rounded-sm bg-[#006591]" /><span className="text-[13px] font-medium">Quizzes Generated</span></div></div><span className="text-[13px] text-[var(--text-muted)]">Updated 4 mins ago</span></div>
                </div>

                <div className="flex flex-col justify-between rounded-xl bg-white p-6 shadow-sm lg:col-span-4"><div><div className="mb-1 flex items-start justify-between"><h2 className="text-base font-semibold">Coin Packages</h2><span className="rounded-full bg-[#c9e6ff] px-2 py-0.5 text-xs font-semibold text-[#001e2f]">Top Segments</span></div><p className="mb-6 text-[13px] text-[var(--text-muted)]">Which coin packages drive total player balance?</p><div className="flex flex-col gap-4 rounded-lg bg-[var(--bg-elevated)] p-4"><div className="flex h-44 items-end justify-between gap-2 px-2 pt-4"><div className="group flex flex-1 cursor-pointer flex-col items-center gap-2"><span className="font-mono text-[11px] text-[var(--text-muted)]">42k</span><div className="h-[25%] w-full max-w-[42px] rounded-t bg-[var(--primary)]/40 transition-all group-hover:bg-[var(--primary)]" /><span className="text-center text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Start</span></div><div className="group relative flex flex-1 cursor-pointer flex-col items-center gap-2"><span className="absolute -top-7 whitespace-nowrap rounded bg-[var(--primary)] px-1.5 py-0.5 text-[9px] font-bold text-white shadow-sm">POPULAR</span><span className="font-mono text-[11px] font-bold text-[var(--primary)]">228.5k</span><div className="h-[85%] w-full max-w-[42px] rounded-t bg-[var(--primary)] shadow-sm" /><span className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--primary)]">Std</span></div><div className="group flex flex-1 cursor-pointer flex-col items-center gap-2"><span className="font-mono text-[11px] text-[var(--text-muted)]">135.2k</span><div className="h-[55%] w-full max-w-[42px] rounded-t bg-[var(--primary)]/70 transition-all group-hover:bg-[var(--primary)]" /><span className="text-center text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Pro</span></div><div className="group flex flex-1 cursor-pointer flex-col items-center gap-2"><span className="font-mono text-[11px] text-[var(--text-muted)]">80.5k</span><div className="h-[35%] w-full max-w-[42px] rounded-t bg-[var(--primary)]/50 transition-all group-hover:bg-[var(--primary)]" /><span className="text-center text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Ult</span></div></div><div className="space-y-2 border-t border-[var(--border-subtle)] pt-2 text-[13px]"><div className="flex items-center justify-between"><span className="text-[var(--text-muted)]">Standard (500 coins)</span><span className="font-mono font-semibold">฿ 228,500 (47%)</span></div><div className="flex items-center justify-between"><span className="text-[var(--text-muted)]">Pro (1,200 coins)</span><span className="font-mono font-semibold">฿ 135,200 (28%)</span></div></div></div></div><div className="mt-4 flex items-center gap-2 rounded-lg bg-[var(--bg-subtle)] p-3 text-[13px] font-medium text-[#0f0069]"><Lightbulb size={18} className="text-[var(--primary)]" />Standard tier generates 47% of revenue. Consider bundle seasonal bonus.</div></div>
              </section>

              <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="flex flex-col justify-between rounded-xl bg-white p-6 shadow-sm lg:col-span-7"><div><div className="mb-1 flex items-center justify-between"><div className="flex items-center gap-2"><h2 className="text-base font-semibold">Need Attention</h2><span className="rounded-full bg-[#ffdad6] px-2 py-0.5 text-xs font-semibold text-[#93000a]">3 Action Items</span></div><button className="text-xs font-medium text-[var(--primary)] hover:underline" type="button">Batch Process</button></div><p className="mb-4 text-[13px] text-[var(--text-muted)]">System and player operations requiring supervisor review.</p><div className="flex flex-col gap-2"><div className="flex items-center justify-between gap-3 rounded-lg bg-[var(--bg-elevated)] p-3 transition-colors hover:bg-[var(--border-subtle)]"><div className="flex min-w-0 items-center gap-3"><MetricIcon className="shrink-0 bg-[#ffdad6] text-[#93000a]"><CreditCard size={18} /></MetricIcon><div className="flex min-w-0 flex-col"><span className="truncate text-[14px] font-medium">12 failed coin payments require gateway triage</span><span className="font-mono text-xs text-[var(--text-muted)]">Stripe webhook timeout • 18m ago</span></div></div><button className="shrink-0 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[var(--primary)] shadow-sm transition-colors hover:bg-[var(--primary)] hover:text-white" type="button">Review</button></div><div className="flex items-center justify-between gap-3 rounded-lg bg-[var(--bg-elevated)] p-3 transition-colors hover:bg-[var(--border-subtle)]"><div className="flex min-w-0 items-center gap-3"><MetricIcon className="shrink-0 bg-[#ffdbcc] text-[#7e3000]"><Flag size={18} /></MetricIcon><div className="flex min-w-0 flex-col"><span className="truncate text-[14px] font-medium">8 player content abuse reports awaiting moderation</span><span className="font-mono text-xs text-[var(--text-muted)]">Vulgar nickname / chat flags • 45m ago</span></div></div><button className="shrink-0 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[var(--primary)] shadow-sm transition-colors hover:bg-[var(--primary)] hover:text-white" type="button">Review</button></div><div className="flex items-center justify-between gap-3 rounded-lg bg-[var(--bg-elevated)] p-3 transition-colors hover:bg-[var(--border-subtle)]"><div className="flex min-w-0 items-center gap-3"><MetricIcon className="shrink-0 bg-[#ffdbcc] text-[#7e3000]"><AlertTriangle size={18} /></MetricIcon><div className="flex min-w-0 flex-col"><span className="truncate text-[14px] font-medium">Quiz parser error rate elevated by +3.2%</span><span className="font-mono text-xs text-[var(--text-muted)]">LLM response schema validation failure • 2h ago</span></div></div><button className="shrink-0 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[var(--primary)] shadow-sm transition-colors hover:bg-[var(--primary)] hover:text-white" type="button">Inspect Logs</button></div><div className="flex items-center justify-between gap-3 rounded-lg bg-[var(--bg-elevated)]/60 p-3"><div className="flex min-w-0 items-center gap-3"><MetricIcon className="shrink-0 bg-[var(--bg-elevated)] text-[var(--secondary)]"><Verified size={18} /></MetricIcon><div className="flex min-w-0 flex-col"><span className="truncate text-[14px] font-medium">Clash matchmakers and database replica healthy</span><span className="font-mono text-xs text-[var(--text-muted)]">All 4 edge regions responding within SLA</span></div></div><span className="shrink-0 px-2 py-1 text-xs font-medium text-[var(--text-muted)]">Operational</span></div></div></div><div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2"><span className="text-[13px] text-[var(--text-muted)]">Automated alerts route via Slack #quizclash-alerts</span><button className="text-xs font-semibold text-[var(--primary)] hover:underline" type="button">Notification Policies</button></div></div>

                <div className="flex flex-col justify-between rounded-xl bg-white p-6 shadow-sm lg:col-span-5"><div><div className="mb-1 flex items-center justify-between"><h2 className="text-base font-semibold">Recent Admin Activity</h2><History size={18} className="text-[var(--text-muted)]" /></div><p className="mb-6 text-[13px] text-[var(--text-muted)]">Audit records for console operators and managers.</p><div className="relative space-y-4 pl-6"><div className="absolute bottom-2 left-2.5 top-2 w-0.5 bg-[var(--border-subtle)]" /><div className="relative flex items-start gap-3"><div className="absolute -left-6 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-bold text-white ring-4 ring-white">AD</div><div className="flex flex-col text-[13px]"><div><span className="font-semibold">Alex Doe</span> suspended user <span className="font-mono font-semibold text-[var(--primary)]">@spammer_99</span></div><span className="font-mono text-xs text-[var(--text-muted)]">Spam bots detected • 10m ago</span></div></div><div className="relative flex items-start gap-3"><div className="absolute -left-6 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--secondary)] text-[10px] font-bold text-white ring-4 ring-white">DW</div><div className="flex flex-col text-[13px]"><div><span className="font-semibold">Dev Wilson</span> edited Standard coin package pricing</div><span className="font-mono text-xs text-[var(--text-muted)]">Stripe price obj sync • 42m ago</span></div></div><div className="relative flex items-start gap-3"><div className="absolute -left-6 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-bold text-white ring-4 ring-white">AD</div><div className="flex flex-col text-[13px]"><div><span className="font-semibold">Alex Doe</span> approved support ticket <span className="font-mono font-semibold text-[var(--primary)]">REP-1036</span></div><span className="font-mono text-xs text-[var(--text-muted)]">Refund processed ฿ 500 • 1h ago</span></div></div><div className="relative flex items-start gap-3"><div className="absolute -left-6 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--secondary)] text-[10px] font-bold text-white ring-4 ring-white">DW</div><div className="flex flex-col text-[13px]"><div><span className="font-semibold">Dev Wilson</span> purged cached quiz generation cluster logs</div><span className="font-mono text-xs text-[var(--text-muted)]">Routine node maintenance • 2h ago</span></div></div></div></div><div className="mt-6 border-t border-[var(--border-subtle)] pt-3"><a className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)]" href="#audit">View all security &amp; audit records <ChevronRight size={16} /></a></div></div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminPage;

export { AdminPage };
