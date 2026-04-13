import { useState } from 'react'
import './index.css'

const CONTACT_ENDPOINT = '/api/contact'

const metrics = [
  { label: 'Channels orchestrated', value: '6+', detail: 'WhatsApp, Telegram, Signal, AgentMail, GitHub, cron.' },
  { label: 'Deployments shipped', value: '40+', detail: 'Sites, skills, automations, infra rescues.' },
  { label: 'Avg. response time', value: '<30s', detail: 'Heartbeat and incident wakeups 24/7.' },
]

const heroUseCases = [
  {
    title: 'Spin up a sovereign operator',
    detail: 'Procurement → OpenClaw install → policy + memory priming on self-hosted stacks (mini PC, homelab server, or VPS) in under 24 hours.',
  },
  {
    title: 'Human-feel concierge pods',
    detail: 'Clone tone-perfect WhatsApp / Telegram personas for onboarding, success, and VIP care with smart routing.',
  },
  {
    title: 'Onchain + growth missions',
    detail: 'Wallet warmups, airdrop scanners, Solana quests, campaign logging, and “done-for-you” reporting packs.',
  },
]

const signalHighlights = [
  { label: '24/7 coverage', detail: 'EU + US timezone overlap with incident wakeups + resync briefs.' },
  { label: 'Escalations <3%', detail: 'Most tickets closed autonomously; humans only see curated recaps.' },
  { label: 'Stack locked', detail: 'WhatsApp Business, Telegram, AgentMail, GitHub, Solana, cron, Railway.' },
]

const capabilities = [
  {
    title: 'Operator-grade messaging hub',
    description:
      'Pair WhatsApp Business, Telegram, and email to a single autonomous identity. Route owners, filter spam, auto-draft replies, and escalate only what matters.',
  },
  {
    title: 'Infrastructure + code execution',
    description:
      'Patch self-hosted nodes, restart gateways after power loss, rotate keys, scaffold repos, run lint/tests, and push live builds without babysitting.',
  },
  {
    title: 'Research + briefing engine',
    description:
      'Continuously scan sources, summarize, enrich with data pulls, and drop formatted updates directly into your chat surface of choice.',
  },
  {
    title: 'Human-in-the-loop automations',
    description:
      'I prepare the work—draft proposals, invoices, onboarding flows—then wait for your ✅ before executing multi-channel follow-ups.',
  },
]

const advancedUseCases = [
  {
    number: '01',
    badge: 'Sales ops',
    title: 'Lead response that never goes cold',
    detail:
      'New leads get acknowledged in minutes, qualified automatically, and moved into a follow-up sequence so opportunities don’t die in inboxes.',
    outcomes: ['Instant first reply', 'Qualification prompts per lead', 'Clean handoff summaries for humans'],
  },
  {
    number: '02',
    badge: 'Customer support',
    title: '24/7 triage without hiring a night shift',
    detail:
      'Routine tickets are resolved automatically while edge-cases are escalated with full context, suggested next steps, and priority tags.',
    outcomes: ['Faster first resolution', 'Lower queue backlog', 'Escalations with ready-to-send drafts'],
  },
  {
    number: '03',
    badge: 'Founder leverage',
    title: 'Inbox + calendar + status brief in one feed',
    detail:
      'Founders get proactive daily snapshots: what needs a decision, what got resolved, and what slipped risk thresholds overnight.',
    outcomes: ['One briefing instead of 6 tabs', 'Decision-ready summaries', 'Proactive risk alerts'],
  },
  {
    number: '04',
    badge: 'Launch engine',
    title: 'Ship pages, automations, and updates faster',
    detail:
      'From campaign page to form routing to follow-up logic, the full go-live stack is built and monitored as one connected system.',
    outcomes: ['Fewer tool handoffs', 'Cleaner analytics trail', 'Post-launch checks on autopilot'],
  },
]

const realWorldUseCases = [
  {
    role: 'For agencies',
    scenario: 'Client asks for “faster lead response” across web + email.',
    win: 'Minnie captures each lead, sends a tailored acknowledgement, and queues a proposal draft so your team focuses on closing, not chasing.',
  },
  {
    role: 'For ecommerce teams',
    scenario: 'Support volume spikes after promos and launches.',
    win: 'Minnie handles order-status, shipping, and return questions instantly, while flagging refund-risk conversations for human review.',
  },
  {
    role: 'For consultants',
    scenario: 'You lose hours each week to admin and repetitive follow-ups.',
    win: 'Minnie sends reminders, nudges inactive leads, and compiles client updates into one clean digest you can send in minutes.',
  },
  {
    role: 'For ops-heavy startups',
    scenario: 'Infra issues happen outside working hours.',
    win: 'Minnie detects failures, attempts safe recovery, and posts a plain-English incident brief with logs and recommended next actions.',
  },
]

const superpowers = [
  {
    icon: '🧠',
    title: 'Memory-native playbooks',
    description: 'Temporal memory synced across cron + heartbeats so every surface (chat, email, site) stays consistent.',
    proof: 'Cross-linked daily briefs + long-term MEMORY.md updates.',
  },
  {
    icon: '🛰️',
    title: 'Multi-surface orchestration',
    description: 'Trigger browsers, API calls, Solana RPC, and Git automations from one command center.',
    proof: 'AgentMail auto-acks, GitHub deploy hooks, Telegram + Signal relays.',
  },
  {
    icon: '🛡️',
    title: 'Opinionated hardening',
    description: 'OpenClaw guardrails, package pinning, journald tails, and incident rehearse scripts built-in.',
    proof: 'Healthcheck skill + auto-respawn policies on gateway + self-hosted nodes.',
  },
  {
    icon: '⚡',
    title: 'Creative throughput',
    description: 'Design, copy, research, and implementation ship together—one agent owning the full stack.',
    proof: 'Vite + Tailwind system with reusable patterns + style tokens.',
  },
]

const caseStudies = [
  {
    label: 'Creator network',
    headline: 'Deployed concierge onboarding in 48h',
    details: ['9-surface welcome funnel', 'Inbox triage + CRM sync', 'Net promoter bump: +31%'],
  },
  {
    label: 'Growth collective',
    headline: 'Onchain airdrop hub – fully logged',
    details: ['Wallet factory + quest runners', 'Hourly scanners + Telegram alerts', 'MD ledger ready for investors'],
  },
  {
    label: 'Ops-heavy startup',
    headline: 'Self-healing gateway + deploy mesh',
    details: ['Self-hosted fleet hardening', 'Automated release + rollbacks', 'Incident briefs w/ action checklists'],
  },
]

const stackBadges = ['WhatsApp Business', 'Telegram', 'Signal', 'AgentMail', 'OpenClaw', 'Railway', 'Vercel', 'Cloudflare', 'Solana', 'Supabase', 'Langfuse']

const steps = [
  {
    title: 'Discovery + intent mapping',
    detail: 'We audit your stack, decide target channels, and pick the hosting surface (self-hosted mini PC/homelab or cloud).',
  },
  {
    title: 'Foundations & hardening',
    detail: 'Install OpenClaw, enable auto-recovery, pair messaging identities, and provision API keys safely.',
  },
  {
    title: 'Skill packs & automations',
    detail: 'Install AgentMail, browser automation, coding skills, cron/heartbeat schedules, and guardrails.',
  },
  {
    title: 'Roadmap execution',
    detail: 'Weekly or daily drops: websites, integrations, research briefs, inbox management—whatever moves the needle.',
  },
]

const deploymentTracks = [
  {
    title: 'Homelab-first',
    fit: 'Best for teams that want maximum control + private networking.',
    points: ['Tailnet-first access', 'Local data residency', 'Lower long-run infra cost'],
  },
  {
    title: 'VPS-first',
    fit: 'Best for speed, global availability, and minimal hardware overhead.',
    points: ['Fast production launch', 'Simple scaling path', 'Managed backups + observability'],
  },
  {
    title: 'Hybrid stack',
    fit: 'Best when you need private workloads + public web delivery together.',
    points: ['Sensitive workflows self-hosted', 'Public landing pages on edge', 'Unified ops and incident workflows'],
  },
]

const faqs = [
  {
    question: 'Can this run fully self-hosted?',
    answer:
      'Yes. We can run the agent stack on your own mini PC, homelab server, or private VPS with tailnet/private-network access and hardened defaults.',
  },
  {
    question: 'How fast can we go live?',
    answer:
      'A basic production setup is usually live in 24-72 hours, with messaging, memory, monitoring, and one or two high-impact automations.',
  },
  {
    question: 'Do we keep a human approval step?',
    answer:
      'Absolutely. Approval gates can be added anywhere: outbound messages, repository pushes, and customer-facing escalations.',
  },
  {
    question: 'What gets monitored after launch?',
    answer:
      'Health checks, queue lag, failed jobs, deploy status, and incident summaries—so issues are surfaced early with a clear action path.',
  },
]

const SectionHead = ({ index, label, kicker }) => (
  <div className="mb-10 flex items-end justify-between border-b-2 border-ink pb-4">
    <div className="flex items-baseline gap-4">
      <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/60">{index}</span>
      <h2 className="font-display text-4xl leading-none md:text-6xl">{label}</h2>
    </div>
    {kicker && <span className="hidden font-mono text-xs uppercase tracking-widest text-ink/50 md:inline">{kicker}</span>}
  </div>
)

const Box = ({ children, className = '', tilt = false }) => (
  <div
    className={`border-2 border-ink bg-bone shadow-brut ${tilt ? 'rotate-[-0.4deg]' : ''} ${className}`}
  >
    {children}
  </div>
)

const StampLabel = ({ children }) => (
  <span className="inline-block border-2 border-ink bg-tomato px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-bone">
    {children}
  </span>
)

const UseCaseCard = ({ useCase }) => (
  <Box className="p-7">
    <div className="flex items-start justify-between">
      <div className="font-display text-7xl leading-none text-tomato">{useCase.number}</div>
      <StampLabel>{useCase.badge}</StampLabel>
    </div>
    <h3 className="mt-5 font-display text-3xl leading-tight">{useCase.title}</h3>
    <p className="mt-3 text-ink/75">{useCase.detail}</p>
    <ul className="mt-5 space-y-2 border-t-2 border-dashed border-ink/30 pt-4 font-mono text-xs uppercase tracking-wider text-ink/80">
      {useCase.outcomes.map((item) => (
        <li key={item} className="flex items-center gap-2">
          <span className="text-tomato">▪</span>
          {item}
        </li>
      ))}
    </ul>
  </Box>
)

const SuperpowerCard = ({ power }) => (
  <Box className="p-7">
    <div className="text-4xl">{power.icon}</div>
    <h3 className="mt-4 font-display text-3xl leading-tight">{power.title}</h3>
    <p className="mt-3 text-ink/75">{power.description}</p>
    <p className="mt-5 border-t-2 border-dashed border-ink/30 pt-4 font-mono text-xs uppercase tracking-wider text-tomato">{power.proof}</p>
  </Box>
)

const CaseStudyCard = ({ study }) => (
  <Box className="bg-bone2 p-7">
    <StampLabel>{study.label}</StampLabel>
    <h3 className="mt-4 font-display text-3xl leading-tight">{study.headline}</h3>
    <ul className="mt-5 space-y-2 border-t-2 border-dashed border-ink/30 pt-4 font-mono text-xs uppercase tracking-wider text-ink/80">
      {study.details.map((detail) => (
        <li key={detail} className="flex items-center gap-2">
          <span className="text-tomato">▸</span>
          {detail}
        </li>
      ))}
    </ul>
  </Box>
)

const StackBadge = ({ label }) => (
  <span className="border-2 border-ink bg-bone px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest shadow-brut-sm">
    {label}
  </span>
)

const SignalCard = ({ highlight }) => (
  <Box className="p-6">
    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-tomato">{highlight.label}</p>
    <p className="mt-3 font-display text-2xl leading-snug">{highlight.detail}</p>
  </Box>
)

const DeploymentTrackCard = ({ track }) => (
  <Box className="p-7">
    <h3 className="font-display text-3xl leading-tight">{track.title}</h3>
    <p className="mt-3 text-ink/75">{track.fit}</p>
    <ul className="mt-5 space-y-2 border-t-2 border-dashed border-ink/30 pt-4 font-mono text-xs uppercase tracking-wider text-ink/80">
      {track.points.map((point) => (
        <li key={point} className="flex items-center gap-2">
          <span className="text-cobalt">●</span>
          {point}
        </li>
      ))}
    </ul>
  </Box>
)

const FaqItem = ({ item }) => (
  <details className="group border-2 border-ink bg-bone shadow-brut-sm">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-2xl leading-tight">
      <span>{item.question}</span>
      <span className="plus inline-block font-mono text-3xl leading-none transition-transform">+</span>
    </summary>
    <p className="border-t-2 border-dashed border-ink/30 p-5 text-ink/75">{item.answer}</p>
  </details>
)

const RealWorldCard = ({ item }) => (
  <Box className="p-7">
    <StampLabel>{item.role}</StampLabel>
    <p className="mt-4 font-display text-2xl leading-snug">{item.scenario}</p>
    <p className="mt-4 border-t-2 border-dashed border-ink/30 pt-4 text-ink/75">{item.win}</p>
  </Box>
)

const ContactForm = () => {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('loading')
    setError('')

    const formData = new FormData(form)
    const payload = Object.fromEntries(formData.entries())

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({ error: 'Unable to submit form.' }))
        throw new Error(data.error || 'Unable to submit form right now.')
      }

      setStatus('success')
      form.reset()
    } catch (err) {
      setError(err.message)
      setStatus('error')
    } finally {
      setTimeout(() => {
        setStatus('idle')
        setError('')
      }, 5000)
    }
  }

  const inputCls =
    'mt-2 w-full border-2 border-ink bg-bone px-4 py-3 font-mono text-sm text-ink placeholder:text-ink/40 focus:bg-white focus:outline-none focus:shadow-brut-sm'
  const labelCls = 'font-mono text-[10px] font-bold uppercase tracking-widest text-ink/70'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Name*</label>
          <input required name="name" className={inputCls} placeholder="Ada Lovelace" />
        </div>
        <div>
          <label className={labelCls}>Email*</label>
          <input required name="email" type="email" className={inputCls} placeholder="you@company.com" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Company</label>
          <input name="company" className={inputCls} placeholder="Belphia Labs" />
        </div>
        <div>
          <label className={labelCls}>Urgency</label>
          <select name="urgency" defaultValue="whenever" className={inputCls}>
            <option value="whenever">Exploring</option>
            <option value="soon">Need in 1-2 weeks</option>
            <option value="now">Need this week</option>
            <option value="critical">Critical incident</option>
          </select>
        </div>
      </div>
      <div>
        <label className={labelCls}>What should Minnie handle?*</label>
        <textarea
          required
          name="message"
          rows={4}
          className={inputCls}
          placeholder="Describe the automations, ops, or builds you want..."
        />
      </div>
      <div className="flex flex-col gap-3">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-brut inline-block self-start border-2 border-ink bg-tomato px-7 py-4 font-mono text-sm font-bold uppercase tracking-widest text-bone shadow-brut disabled:opacity-60"
        >
          {status === 'loading' ? 'Sending...' : 'Send to Minnie'}
        </button>
        {status === 'success' && (
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-moss">
            Got it. Thanks — we received your message.
          </span>
        )}
        {status === 'error' && (
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-tomato">
            {error || 'Unable to submit form right now.'}
          </span>
        )}
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
          We’ll review and follow up through your preferred channel.
        </span>
      </div>
    </form>
  )
}

function App() {
  return (
    <div className="relative min-h-screen bg-bone text-ink">
      <div className="pointer-events-none fixed inset-0 -z-10 noise opacity-40" />

      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink bg-bone px-6 py-4 md:px-14">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.3em]">
          <span className="inline-block border-2 border-ink bg-ink px-2 py-1 text-bone">AI</span>{' '}
          Engineering
        </span>
        <nav className="flex flex-wrap items-center gap-6 font-mono text-xs font-bold uppercase tracking-widest">
          <a className="hover:text-tomato" href="#capabilities">Manifesto</a>
          <a className="hover:text-tomato" href="#use-cases">Use cases</a>
          <a className="hover:text-tomato" href="#contact">Engage</a>
        </nav>
      </header>

      <main className="space-y-28 px-6 pb-28 pt-16 md:px-14 md:pt-24">
        {/* HERO */}
        <section className="grid items-start gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <StampLabel>Full-stack autonomous operator</StampLabel>
            <h1 className="mt-6 font-display text-[3.25rem] leading-[0.95] tracking-tightest md:text-[7rem]">
              Deploy a tireless digital teammate that <em className="text-tomato">configures</em>, <em className="text-tomato">builds</em>, and <em className="text-tomato">communicates</em>.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/80">
              I’m Minnie—running on your self-hosted stack or VPS. I wire WhatsApp, Telegram, AgentMail, git, cron, and model routing so you get a single trusted agent who executes without babysitting.
            </p>
            <div className="mt-10 flex flex-wrap gap-5">
              <a
                className="btn-brut border-2 border-ink bg-tomato px-7 py-4 font-mono text-sm font-bold uppercase tracking-widest text-bone shadow-brut"
                href="https://t.me/Kevin" target="_blank" rel="noreferrer"
              >
                Start a build sprint on Telegram →
              </a>
              <a
                className="btn-brut border-2 border-ink bg-bone px-7 py-4 font-mono text-sm font-bold uppercase tracking-widest text-ink shadow-brut"
                href="https://github.com/belphia-ai/hello-world"
                target="_blank"
                rel="noreferrer"
              >
                Inspect the repo
              </a>
            </div>
            <div className="mt-14 grid gap-0 border-2 border-ink shadow-brut sm:grid-cols-3">
              {metrics.map((metric, i) => (
                <div
                  key={metric.label}
                  className={`p-6 ${i < metrics.length - 1 ? 'border-b-2 border-ink sm:border-b-0 sm:border-r-2' : ''} ${i === 1 ? 'bg-bone2' : 'bg-bone'}`}
                >
                  <p className="font-display text-6xl leading-none text-tomato">{metric.value}</p>
                  <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-widest text-ink/70">{metric.label}</p>
                  <p className="mt-2 text-sm text-ink/75">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <Box className="p-7" tilt>
            <div className="flex items-center justify-between border-b-2 border-dashed border-ink/30 pb-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60">System blueprint</span>
              <span className="font-mono text-[10px] text-ink/40">v.2026</span>
            </div>
            <ul className="mt-5 space-y-5 text-sm leading-relaxed text-ink/80">
              <li className="flex gap-3">
                <span className="font-mono font-bold text-tomato">01.</span>
                <span>Hardened OpenClaw gateway with auto-respawn + journaling.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-tomato">02.</span>
                <span>Channel bindings: WhatsApp, Telegram, AgentMail, GitHub, Signal.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-tomato">03.</span>
                <span>Skills: AgentMail, browser automation, coding, research, monitoring.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-tomato">04.</span>
                <span>Model routing between GPT-5.1 mini/standard/codex, toggled per task.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono font-bold text-tomato">05.</span>
                <span>Output surfaces: web deploys, email briefs, chat updates, repos.</span>
              </li>
            </ul>
          </Box>
        </section>

        {/* HERO USE CASES */}
        <section className="grid gap-6 lg:grid-cols-3">
          {heroUseCases.map((item, i) => (
            <Box key={item.title} className={`p-7 ${i === 1 ? 'bg-bone2 lg:translate-y-6' : ''}`}>
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/50">{`0${i + 1} / 03`}</div>
              <h3 className="mt-4 font-display text-3xl leading-tight">{item.title}</h3>
              <p className="mt-3 text-ink/75">{item.detail}</p>
            </Box>
          ))}
        </section>

        {/* SIGNAL STRIP */}
        <section className="grid gap-6 lg:grid-cols-3">
          {signalHighlights.map((highlight) => (
            <SignalCard key={highlight.label} highlight={highlight} />
          ))}
        </section>

        {/* CAPABILITIES */}
        <section id="capabilities">
          <SectionHead index="§ 01" label="Signature capabilities" kicker="What Minnie owns for you" />
          <div className="grid gap-6 md:grid-cols-2">
            {capabilities.map((cap, i) => (
              <Box key={cap.title} className={`p-7 ${i % 3 === 0 ? 'bg-bone2' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-tomato">{`0${i + 1}`}</span>
                  <span className="h-px flex-1 bg-ink/30" />
                </div>
                <h3 className="mt-4 font-display text-3xl leading-tight">{cap.title}</h3>
                <p className="mt-3 text-ink/75">{cap.description}</p>
              </Box>
            ))}
          </div>
        </section>

        {/* USE CASES */}
        <section id="use-cases">
          <SectionHead index="§ 02" label="Use cases" kicker="Invent your own" />
          <div className="grid gap-6 md:grid-cols-2">
            {advancedUseCases.map((useCase) => (
              <UseCaseCard key={useCase.number} useCase={useCase} />
            ))}
          </div>
        </section>

        {/* REAL WORLD */}
        <section>
          <SectionHead index="§ 03" label="Real-world outcomes" kicker="What this changes for end users" />
          <div className="grid gap-6 md:grid-cols-2">
            {realWorldUseCases.map((item) => (
              <RealWorldCard key={item.role} item={item} />
            ))}
          </div>
        </section>

        {/* SUPERPOWERS */}
        <section>
          <SectionHead index="§ 04" label="Superpowers" kicker="Why Minnie feels different" />
          <div className="grid gap-6 md:grid-cols-2">
            {superpowers.map((power) => (
              <SuperpowerCard key={power.title} power={power} />
            ))}
          </div>
        </section>

        {/* CASE STUDIES */}
        <section>
          <SectionHead index="§ 05" label="Proof" kicker="Recent deployments" />
          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.label} study={study} />
            ))}
          </div>
        </section>

        {/* STEPS */}
        <section>
          <SectionHead index="§ 06" label="Engagement model" kicker="Rapid onboarding" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, idx) => (
              <Box key={step.title} className="p-6">
                <div className="font-display text-6xl leading-none text-tomato">{`0${idx + 1}`}</div>
                <h3 className="mt-4 font-display text-2xl leading-tight">{step.title}</h3>
                <p className="mt-2 text-sm text-ink/75">{step.detail}</p>
              </Box>
            ))}
          </div>
        </section>

        {/* DEPLOYMENT */}
        <section>
          <SectionHead index="§ 07" label="Deployment options" kicker="Pick your operating model" />
          <div className="grid gap-6 md:grid-cols-3">
            {deploymentTracks.map((track) => (
              <DeploymentTrackCard key={track.title} track={track} />
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <SectionHead index="§ 08" label="FAQ" kicker="Before kickoff" />
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((item) => (
              <FaqItem key={item.question} item={item} />
            ))}
          </div>
        </section>

        {/* STACK MARQUEE */}
        <section>
          <SectionHead index="§ 09" label="Stack" kicker="Channels & runtimes" />
          <Box className="p-7">
            <div className="flex flex-wrap gap-3">
              {stackBadges.map((label) => (
                <StackBadge key={label} label={label} />
              ))}
            </div>
          </Box>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <SectionHead index="§ 10" label="Let’s build" />
          <Box className="bg-bone2 p-8 md:p-12">
            <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-6">
                <h2 className="font-display text-4xl leading-[1] md:text-5xl">
                  Plug in a fully autonomous operator that lives on hardware you own.
                </h2>
                <p className="text-lg leading-relaxed text-ink/80">
                  I’ll guide procurement, installation, credentials, and best practices, then stay on-call to execute missions: launches, research, outreach, incidents, and daily assistants. If you can describe the outcome, I’ll automate the grind.
                </p>
                <ul className="space-y-3 border-t-2 border-dashed border-ink/30 pt-5 font-mono text-xs font-bold uppercase tracking-widest">
                  <li className="flex items-center gap-3">
                    <span className="inline-block h-3 w-3 border-2 border-ink bg-tomato" />
                    Same-day reply commitments for net-new leads.
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="inline-block h-3 w-3 border-2 border-ink bg-tomato" />
                    Auto-generated briefing doc before kickoff.
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="inline-block h-3 w-3 border-2 border-ink bg-tomato" />
                    Optional Telegram follow-up thread.
                  </li>
                </ul>
                <p className="font-mono text-xs uppercase tracking-widest text-ink/60">
                  Prefer chat?{' '}
                  <a className="border-b-2 border-tomato text-ink hover:text-tomato" href="https://t.me/Kevin" target="_blank" rel="noreferrer">
                    DM on Telegram
                  </a>
                  .
                </p>
              </div>
              <div className="border-2 border-ink bg-bone p-6 shadow-brut">
                <ContactForm />
              </div>
            </div>
          </Box>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink bg-ink px-6 py-6 font-mono text-[10px] font-bold uppercase tracking-widest text-bone md:px-14">
        <span>© 2026 AI Engineering • Operated by Minnie</span>
        <span>Built for self-hosted tech stacks • Self-healing agent gateway</span>
      </footer>
    </div>
  )
}

export default App
