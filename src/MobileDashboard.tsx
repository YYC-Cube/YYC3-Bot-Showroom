import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const bots = [
  { name: 'Beacon', level: 1, price: 250, color: '#8ad7c7', dark: '#255c60', light: '#a4ffe1', tier: 'Origin', mood: 'Friendly', copy: 'A curious signal scout from the outer grid.' },
  { name: 'Sentinel', level: 2, price: 680, color: '#a4b8eb', dark: '#394877', light: '#c5dbff', tier: 'Origin', mood: 'Guarded', copy: 'A machine built to watch the perimeter.' },
  { name: 'Rift', level: 3, price: 1250, color: '#eba55f', dark: '#793e2f', light: '#ffcf92', tier: 'Rogue', mood: 'Agitated', copy: 'An unstable unit with a short fuse.' },
  { name: 'Fury', level: 4, price: 2450, color: '#fb5a59', dark: '#851b33', light: '#ff9b7c', tier: 'Rogue', mood: 'Hostile', copy: 'A rogue chassis with a permanently burning visor.' },
  { name: 'Hexfang', level: 5, price: 4200, color: '#c086e6', dark: '#63285f', light: '#ff9bea', tier: 'Infernal', mood: 'Demonic', copy: 'A horned anomaly that answers only to its own signal.' },
  { name: 'Hellcore', level: 6, price: 6900, color: '#ff394c', dark: '#8c152e', light: '#ff907d', tier: 'Infernal', mood: 'Overlord', copy: 'The final form: a winged machine with an ember for a heart.' },
]
type Bot = typeof bots[number]
type FleetBot = { id: number; level: number; claims: number }
type Entry = { kind: string; amount: number; detail: string; date: string }
const tiers = ['Origin', 'Rogue', 'Infernal']
const format = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })
const money = (cents: number) => format.format(cents / 100)
const localDay = () => new Date().toLocaleDateString('en-CA')
const nextAmount = ({ level, claims }: FleetBot) => {
  const price = bots[level - 1].price * 100
  return claims < 60 ? Math.floor((claims + 1) * price / 30) - Math.floor(claims * price / 30) : 0
}
const nav = ['home', 'bots', 'about', 'me']
const card = 'rounded-xl border border-[#45313a] bg-[#1c1319]'
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#ff505a] px-3 text-sm font-bold text-[#200c14] hover:bg-[#ff7880] focus-visible:outline-[#fff0ed] disabled:cursor-not-allowed disabled:bg-[#48333d] disabled:text-[#e0c2cb]'
const subtle = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#6d424e] bg-[#24151d] px-3 text-sm font-bold text-[#ffe2e4] hover:bg-[#38202c]'
const input = 'mt-2 min-h-12 w-full rounded-lg border border-[#7d5363] bg-[#130d13] px-3 text-base text-[#fff3f1]'
const secondary = 'text-[#d1b6bf]'

function AnimatedMoney({ value }: { value: number }) {
  const [display, setDisplay] = useState(0)
  const current = useRef(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = value
      setDisplay(value)
      return
    }
    const from = current.current
    const start = performance.now()
    let frame = 0
    const tick = (time: number) => {
      const progress = Math.min(1, (time - start) / 550)
      current.current = Math.round(from + (value - from) * (1 - (1 - progress) ** 3))
      setDisplay(current.current)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])
  return <><span key={value} aria-hidden="true" className="inline-block animate-[ledger-settle_.35s_ease-out] font-mono tabular-nums">{money(display)}</span><span className="sr-only">{money(value)}</span></>
}

function Glyph({ name, size = 21 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/></>,
    bots: <><rect x="4" y="6" width="16" height="14" rx="5"/><path d="M12 3v3M1 12v3m22-3v3M9 15h6"/><path d="M8.5 11h.01m7 0h.01" strokeWidth="3"/></>,
    about: <><circle cx="12" cy="12" r="9"/><path d="M12 10v6m0-9h.01"/></>,
    me: <><rect x="3" y="4" width="18" height="16" rx="4"/><circle cx="8.5" cy="10" r="1.7"/><path d="M6 16c.4-2 4.6-2 5 0m3-7h4m-4 4h4"/></>,
    wallet: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M21 10h-5v5h5m-4-2.5h.1"/></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    down: <path d="M12 4v15m-6-6 6 6 6-6"/>,
    up: <path d="M12 20V5m-6 6 6-6 6 6"/>,
    chevron: <path d="m9 6 6 6-6 6"/>,
    eye: <><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-12 6 2 2 4-4"/></>,
    history: <><path d="M4 10a8 8 0 1 1 1 7M4 5v5h5m3-2v5l3 2"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
    help: <><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3h.01"/></>,
    key: <><circle cx="8" cy="8" r="4"/><path d="m11 11 8 8m-3-3 3-3"/></>,
    phone: <><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></>,
    logout: <><path d="M11 5H4v14h7m-1-7h10m-4-4 4 4-4 4"/></>,
    close: <path d="m6 6 12 12M6 18 18 6"/>,
    refresh: <path d="M20 6v5h-5m-11 7v-5h5M5 9a7 7 0 0 1 12-4l3 4M4 15l3 4a7 7 0 0 0 12-4"/>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name] ?? paths.help}</svg>
}

function Robot({ bot, className = '' }: { bot: Bot; className?: string }) {
  const id = useId()
  const level = bot.level
  const shellPath = level <= 2 ? 'M75 49Q110 36 145 49L161 68v39l-15 16H74l-15-16V68z' : 'M71 49 82 42h56l11 7 18 23-8 38-24 18H85l-24-18-8-38z'
  const eye = level <= 2 ? '#c8fff3' : bot.light
  return <svg aria-hidden="true" viewBox="0 0 220 180" className={className}>
    <defs>
      <linearGradient id={`${id}a`} x2=".82" y2="1"><stop stopColor={bot.light}/><stop offset=".27" stopColor={bot.color}/><stop offset=".68" stopColor={bot.dark}/><stop offset="1" stopColor="#241420"/></linearGradient>
      <linearGradient id={`${id}b`} x2=".7" y2="1"><stop stopColor="#291e2c"/><stop offset=".4" stopColor="#0c111b"/><stop offset="1" stopColor="#181321"/></linearGradient>
      <filter id={`${id}glow`} x="-70%" y="-100%" width="240%" height="300%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <g stroke={bot.color} fill="none"><ellipse cx="110" cy="153" rx="65" ry="11" opacity=".52"/><ellipse cx="110" cy="153" rx="79" ry="15" opacity=".37" strokeDasharray="3 5"/></g>
    <g className="motion-safe:animate-[bot-hover_4s_ease-in-out_infinite]">
      {level === 6 && <path d="M64 106 12 67l10 31-6 23 20-7 12 17 20-8m88-17 52-39-10 31 6 23-20-7-12 17-20-8" fill={`url(#${id}a)`} stroke={bot.color} strokeWidth="1.2"/>}
      {level <= 2 ? <><path d={level === 1 ? 'M105 49 98 27' : 'M80 51 73 27m67 24 7-24'} stroke={bot.color} strokeWidth="4" strokeLinecap="round"/><circle cx={level === 1 ? '97' : '72'} cy="25" r="5" fill={eye}/>{level === 2 && <circle cx="148" cy="25" r="5" fill={eye}/>}</> : <path d={level >= 5 ? 'M72 60Q46 51 40 12 53 30 83 45m65 15q26-9 32-48-13 18-43 33' : 'm68 59-9-22 24 12m69 10 9-22-24 12'} fill={`url(#${id}a)`} stroke={bot.color} strokeWidth="1.4"/>}
      <path d="M70 103 47 104l-8 20 14 7 16-15m81-13 23 1 8 20-14 7-16-15M77 111h66l-7 22-13 11H97l-13-11z" fill={`url(#${id}a)`} stroke={bot.color} strokeWidth="1.1"/>
      <path d={shellPath} fill={`url(#${id}a)`} stroke={bot.color} strokeWidth="1.5"/>
      <path d="m79 61 12-7h38l12 7 12 16-7 23-9 8H83l-9-8-7-23z" fill={`url(#${id}b)`} stroke={bot.light} strokeOpacity=".8"/>
      <path d="m80 65 12-6h36" stroke="#fff" strokeOpacity=".35" fill="none"/>
      <g fill={eye}>
        {level === 1 ? <><rect x="86" y="72" width="9" height="15" rx="4.5"/><rect x="125" y="72" width="9" height="15" rx="4.5"/><path d="M103 90q7 8 14 0" stroke={eye} strokeWidth="2" fill="none" strokeLinecap="round"/></>
          : level === 2 ? <path d="m83 75 17 1-4 8H86zm54 0-17 1 4 8h10zm-32 17h10v2h-10z"/>
          : <><path d="m79 70 24 10-7 8-13-7zm62 0-24 10 7 8 13-7z" filter={`url(#${id}glow)`} opacity=".8"/><path d="m79 70 24 10-7 8-13-7zm62 0-24 10 7 8 13-7z"/>{level < 5 ? <path d="m101 96 9-5 9 5" stroke={eye} strokeWidth="2" fill="none"/> : <path d="M96 93h28l-7 9h-14zm5 1 4 5 2-5m12 0-4 5-2-5" fillRule="evenodd"/>}</>}
      </g>
      <path d="m110 126 5 5-5 5-5-5z" fill={eye}/>
    </g>
  </svg>
}

function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])
  return <dialog ref={ref} aria-labelledby={titleId} onCancel={event => { event.preventDefault(); close() }} className="fixed inset-x-0 top-auto bottom-0 mx-auto mb-0 max-h-[85dvh] w-full max-w-[450px] overflow-y-auto rounded-t-2xl border border-[#66404f] bg-[#20151d] p-5 pb-8 text-[#fff3f1] shadow-2xl backdrop:bg-[#0d050b]/75 sm:bottom-5 sm:rounded-2xl">
    <div className="mb-4 flex items-center justify-between gap-3"><h2 id={titleId} className="font-display text-2xl font-bold tracking-tight">{title}</h2><button type="button" className="grid size-11 shrink-0 place-items-center rounded-lg border border-[#6d424e] bg-[#321e2a] text-[#ffdce3]" onClick={close} aria-label="Close"><Glyph name="close"/></button></div>
    {children}
  </dialog>
}

function BotCard({ bot, open }: { bot: Bot; open: () => void }) {
  return <article className={`${card} overflow-hidden`}>
    <div className="relative isolate flex h-[195px] items-center justify-center overflow-hidden border-b border-[#45313a]" style={{ background: `radial-gradient(ellipse at 50% 56%, ${bot.dark}aa, #171016 70%)`, color: bot.light }}>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(#edc1d01a_1px,transparent_1px),linear-gradient(90deg,#edc1d01a_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse,black,transparent_83%)]"/>
      <div className="absolute inset-y-7 left-4 w-7 border-y border-l border-current opacity-40"/>
      <div className="absolute inset-y-7 right-4 w-7 border-y border-r border-current opacity-40"/>
      <div className="absolute top-3 left-5 rounded-sm border border-current bg-[#151017] px-2 py-1 font-mono text-xs font-bold">LVL {String(bot.level).padStart(2, '0')}</div>
      <span className="absolute top-4 right-5 font-mono text-xs font-bold tracking-wide uppercase">{bot.mood}</span>
      <span aria-hidden="true" className="absolute -z-10 font-display text-[7rem] leading-none font-bold opacity-10">0{bot.level}</span>
      <Robot bot={bot} className="mt-6 h-[175px] w-[214px]"/>
    </div>
    <div className="p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1"><h3 className="font-display text-2xl font-bold tracking-tight">{bot.name}</h3><strong className="font-mono text-sm text-[#ff9d9f]">{money(bot.price * 100)} <span className={secondary}>to activate</span></strong></div>
      <p className={`mt-1 text-sm leading-6 ${secondary}`}>{bot.copy}</p>
      <div className="mt-3 grid grid-cols-2 divide-x divide-[#51303e] rounded-md border border-[#51303e] bg-[#151017]">
        <div className="min-w-0 px-2.5 py-2"><div className={`text-sm ${secondary}`}>Per 30 claims</div><strong className="break-words font-mono text-[#ffaaa9]"><AnimatedMoney value={bot.price * 100}/></strong></div>
        <div className="min-w-0 px-2.5 py-2"><div className={`text-sm ${secondary}`}>60-claim total</div><strong className="break-words font-mono"><AnimatedMoney value={bot.price * 200}/></strong></div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><p className={`text-sm ${secondary}`}>≈ {money(Math.round(bot.price * 100 / 30))} / day</p><button className={button} onClick={open}>Activate bot <Glyph name="arrow" size={17}/></button></div>
    </div>
  </article>
}

const menuGroups = [
  { title: 'History', items: [['Top-up history', 'history'], ['Withdrawal history', 'history']] },
  { title: 'Activities', items: [['Daily check-in', 'calendar']] },
  { title: 'Services', items: [['Support', 'help'], ['About GSBcoin', 'bots']] },
  { title: 'Settings', items: [['Change password', 'key'], ['Edit profile', 'me'], ['Get the app', 'phone'], ['Reset beta balances', 'refresh']] },
]

export default function MobileDashboard({ page }: { page: string }) {
  const [filter, setFilter] = useState('All')
  const [wallet, setWallet] = useState(0)
  const [payout, setPayout] = useState(0)
  const [fleet, setFleet] = useState<FleetBot[]>([{ id: 0, level: 1, claims: 0 }])
  const [history, setHistory] = useState<Entry[]>([])
  const [lastClaim, setLastClaim] = useState('')
  const [name, setName] = useState('Grid Pilot')
  const [visible, setVisible] = useState(true)
  const [signedIn, setSignedIn] = useState(true)
  const [panel, setPanel] = useState('')
  const [selected, setSelected] = useState<Bot | null>(null)
  const [amount, setAmount] = useState('')
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const active = fleet.filter(bot => bot.claims < 60)
  const reward = fleet.reduce((sum, bot) => sum + nextAmount(bot), 0)
  const claimed = lastClaim === localDay()
  const open = (title: string) => { setPanel(title); setAmount(''); setDraft(name); setError(''); setNotice('') }
  const close = () => { setPanel(''); setError(''); setSelected(null) }
  const add = (kind: string, amount: number, detail: string) => {
    setHistory(log => [{ kind, amount, detail, date: new Date().toISOString() }, ...log])
  }
  const transfer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const cents = Math.round(Number(amount) * 100)
    if (!Number.isSafeInteger(cents) || cents <= 0 || cents > 10000000) return setError('Enter a test amount between ₱0.01 and ₱100,000.')
    if (panel === 'Withdraw') {
      if (cents > payout) return setError('This exceeds your available beta payout balance.')
      setPayout(payout - cents); add('Withdrawal', -cents, 'Simulated withdrawal')
    } else {
      setWallet(wallet + cents); add('Top-up', cents, 'Simulated wallet credit')
    }
    setNotice(`${panel === 'Withdraw' ? 'Withdrawal' : 'Top-up'} simulated: ${money(cents)}.`)
    close()
  }
  const activate = () => {
    if (!selected) return
    const cost = selected.price * 100
    if (wallet < cost) return setError('Not enough beta wallet credit. Add a simulated top-up first.')
    setWallet(wallet - cost)
    setFleet(list => [...list, { id: list.length, level: selected.level, claims: 0 }])
    add('Activation', -cost, `${selected.name} · L${selected.level}`)
    setNotice(`${selected.name} added to your fleet.`)
    close()
  }
  const claim = () => {
    if (lastClaim === localDay() || reward <= 0) return
    setLastClaim(localDay())
    setPayout(payout + reward)
    setFleet(list => list.map(bot => ({ ...bot, claims: Math.min(60, bot.claims + 1) })))
    add('Daily claim', reward, 'Credited to beta payout wallet')
    setNotice(`${money(reward)} added to your beta payout wallet.`)
    close()
  }
  const row = (label: string, icon: string) => <button key={label} type="button" className="flex min-h-[55px] w-full items-center gap-3 px-3.5 text-left text-sm font-semibold hover:bg-[#30202a]" onClick={() => open(label)}><span className="grid size-8 shrink-0 place-items-center rounded-md bg-[#39222e] text-[#ff9aa6]"><Glyph name={icon} size={17}/></span><span className="flex-1">{label}</span><span className="text-[#d199ab]"><Glyph name="chevron" size={16}/></span></button>
  const tile = (label: string, icon: string) => <button type="button" className={`${card} flex min-h-[58px] items-center gap-2 p-2.5 text-left text-sm font-bold hover:bg-[#30202a]`} onClick={() => open(label)}><span className="grid size-8 shrink-0 place-items-center rounded-md bg-[#39222e] text-[#ff9aa6]"><Glyph name={icon} size={17}/></span>{label}</button>
  const entries = history.filter(entry => panel === 'Top-up history' ? entry.kind === 'Top-up' : panel === 'Withdrawal history' ? entry.kind === 'Withdrawal' : true)
  return <div className="min-h-dvh bg-[#100c11] bg-[radial-gradient(ellipse_at_top,#441625_0%,transparent_68%)] text-[#fff2ef]">
    <div className="mx-auto min-h-dvh max-w-[450px] bg-[#140e14] shadow-[0_0_90px_#0b070aa0] sm:border-x sm:border-[#45313a]">
      <header className="flex min-h-[67px] items-center justify-between gap-2 border-b border-[#45313a] bg-[#1a1119] px-4 sm:px-5">
        <a href="#home" aria-label="GSBcoin home" className="flex min-h-11 items-center gap-2 font-display text-2xl font-bold tracking-[-.06em]"><span className="grid size-9 place-items-center rounded-lg border border-[#ac444e] bg-[#351621] text-[#ff6670]"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 40 40" fill="none"><path d="m20 2 16 9v18l-16 9-16-9V11z" stroke="currentColor" strokeWidth="2"/><path d="m29 14-9-5-10 6v10l10 6 10-6v-7H20v4h5v1l-5 3-6-3v-6l6-4 6 3z" fill="currentColor"/></svg></span><span>GSB<span className="text-[#ff737b]">coin</span></span></a>
        <span className="flex items-center gap-2 rounded-md border border-[#824350] bg-[#2c1721] px-2.5 py-1.5 font-mono text-xs font-bold tracking-wide text-[#ffb3b7]"><span className="size-1.5 rounded-full bg-[#ff5965] motion-safe:animate-[beta-beacon_2s_ease-out_3]"/> BETA MODE</span>
      </header>
      <main id="dashboard-content" tabIndex={-1} className="px-4 pt-5 pb-28 sm:px-5">
        <p role="status" className={notice ? 'mb-4 rounded-xl border border-[#774753] bg-[#30202a] p-3 text-sm font-semibold text-[#ffd6dd]' : 'sr-only'}>{notice}</p>
        {!signedIn ? <section className={`${card} p-5`}><h1 className="font-display text-3xl font-bold">Session ended</h1><p className={`mt-2 text-sm ${secondary}`}>The beta doesn’t use accounts or credentials.</p><button className={`${button} mt-4`} onClick={() => setSignedIn(true)}>Resume beta</button></section> : <>
          {page === 'bots' && <>
            <p className="font-mono text-sm font-bold tracking-[.12em] text-[#ff8d95]">FLEET INDEX / 01—06</p>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2"><h1 className="font-display text-[clamp(1.85rem,8vw,2.55rem)] leading-tight font-bold tracking-[-.06em]">Bot showroom<span className="text-[#ff5965]">.</span></h1><button className={subtle} onClick={() => open('My fleet')}><Glyph name="bots" size={17}/> Fleet <span className="font-mono text-[#ffabb3]">{active.length}</span></button></div>
            <p className={`mt-2 text-sm leading-6 ${secondary}`}>From friendly scouts to infernal machines. Compare activation costs and simulated rewards.</p>
            <div className="mt-4 grid grid-cols-4 gap-1 rounded-lg border border-[#45313a] bg-[#1e151d] p-1" aria-label="Filter bots">{['All', ...tiers].map(tier => <button key={tier} type="button" onClick={() => setFilter(tier)} aria-pressed={filter === tier} className="min-h-11 rounded-md px-0.5 text-sm font-bold text-[#e5c5cf] hover:bg-[#382532] aria-pressed:bg-[#ff505a] aria-pressed:text-[#240e16]">{tier}</button>)}</div>
            {tiers.filter(tier => filter === 'All' || tier === filter).map(tier => <section key={tier} className="mt-5"><h2 className="mb-2.5 flex items-center gap-2 font-display text-lg font-bold tracking-tight"><span className="size-2 rotate-45 bg-[#ff5965]"/>{tier} class</h2><div className="grid gap-3">{bots.filter(bot => bot.tier === tier).map(bot => <BotCard key={bot.level} bot={bot} open={() => { open(`Activate ${bot.name}`); setSelected(bot) }}/>)}</div></section>)}
            <p className={`mt-5 text-sm leading-6 ${secondary}`}>Each unit supports up to 60 daily claims. The beta total is twice its activation cost, including the original cost. Credits have no cash value.</p>
          </>}
          {page === 'me' && <>
            <h1 className="mb-4 font-display text-3xl font-bold tracking-tight">My console<span className="text-[#ff5965]">.</span></h1>
            <section className="relative isolate overflow-hidden rounded-xl border border-[#824350] bg-[#24151d] bg-[linear-gradient(115deg,#451a2b,transparent_75%)] p-3.5">
              <div className="flex items-center gap-3"><div aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-md border border-[#b75d70] bg-[#3b1e2c] font-display text-xl font-bold text-[#ffc4cb]">{name.trim().slice(0, 1).toUpperCase()}</div><div className="min-w-0 flex-1"><p className="font-mono text-sm text-[#ffabb7]">PILOT PROFILE</p><h2 className="font-display text-lg leading-tight font-bold [overflow-wrap:anywhere]">{name}</h2></div><button aria-label="Edit pilot profile" className="grid size-11 shrink-0 place-items-center rounded-lg border border-[#8d4d5d] text-[#ffd4db]" onClick={() => open('Edit profile')}><Glyph name="me" size={18}/></button></div>
            </section>
            <section className={`${card} mt-3 p-3.5`}><div className="flex items-center justify-between gap-1"><h2 className="font-mono text-sm font-bold text-[#ffb0b7]">BETA WALLET</h2><button type="button" aria-label={visible ? 'Hide wallet balance' : 'Show wallet balance'} aria-pressed={!visible} className="grid size-11 shrink-0 place-items-center rounded-lg text-[#ffabb3] hover:bg-[#39222e]" onClick={() => setVisible(!visible)}><Glyph name="eye" size={19}/></button></div><output aria-live="polite" className="block text-3xl font-bold tracking-tight [overflow-wrap:anywhere]">{visible ? <AnimatedMoney value={wallet}/> : '••••••'}</output><p className={`mt-1 text-sm ${secondary}`}>Test credits · no cash value</p><div className="mt-3 grid grid-cols-2 gap-2"><button className={button} onClick={() => open('Top up')}><Glyph name="down" size={16}/>Top up</button><button className={subtle} onClick={() => open('Withdraw')}><Glyph name="up" size={16}/>Withdraw</button></div></section>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {tile('My fleet', 'bots')}{tile('Activity', 'calendar')}{tile('Payout wallet', 'wallet')}{tile('Messages', 'mail')}
            </div>
            {menuGroups.map(group => <section key={group.title} className="mt-5"><h2 className="mb-2 font-mono text-sm font-bold tracking-wide text-[#ffabb3] uppercase">{group.title}</h2><div className={`${card} divide-y divide-[#45313a] overflow-hidden`}>{group.items.map(([label, icon]) => row(label, icon))}</div></section>)}
            <button className={`${subtle} mt-4 w-full`} onClick={() => open('Log out')}><Glyph name="logout" size={17}/>Log out</button>
          </>}
          {page === 'home' && <>
            <section className="relative isolate overflow-hidden rounded-xl border border-[#824350] bg-[#2c1220] bg-[radial-gradient(ellipse_at_95%_0%,#832642,transparent_71%)] p-5"><Robot bot={bots[3]} className="pointer-events-none absolute -right-10 -bottom-6 -z-10 w-52 opacity-30"/><p className="font-mono text-sm font-bold tracking-wide text-[#ffb0bb]">GSB / CONTROL ROOM</p><h1 className="mt-2 font-display text-4xl leading-tight font-bold tracking-tight">Pilot dashboard</h1><p className="mt-2 max-w-64 text-sm leading-6 text-[#ffe3ea]">Build your fleet, check in daily, and track test credits. No real money is involved.</p><a href="#bots" className={`${button} mt-4`}>Browse bots <Glyph name="arrow" size={16}/></a></section>
            <div className="mt-4 grid grid-cols-2 gap-2.5">{tile('Daily check-in', 'calendar')}{tile('My fleet', 'bots')}{tile('Payout wallet', 'wallet')}{tile('Activity', 'history')}</div>
            <section className={`${card} mt-4 p-4`}><h2 className="font-display text-xl font-bold">How this beta version works</h2><ol className={`mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 ${secondary}`}><li>Add test credits in Me to activate a bot.</li><li>Check in once a day to claim a share of each active bot’s simulated total, up to 60 claims per bot.</li><li>Claimed credits appear in your payout wallet. They can’t be redeemed for money.</li></ol><a href="#resources" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-[#ffadb4] underline">Read the digital asset guides</a></section>
          </>}
          {page === 'about' && <>
            <p className="font-mono text-sm font-bold tracking-[.12em] text-[#ff8d95]">GSB / FIELD NOTES</p><h1 className="mt-1 font-display text-4xl font-bold tracking-tight">About GSBcoin<span className="text-[#ff5965]">.</span></h1>
            <p className={`mt-3 text-sm leading-6 ${secondary}`}>GSBcoin is a mobile beta for exploring bot fleets, daily claims, and how a wallet ledger changes with each action.</p>
            <section className={`${card} mt-4 p-4`}><h2 className="font-display text-xl font-bold">Learn the essentials</h2><p className={`mt-2 text-sm leading-6 ${secondary}`}>Read how digital assets and wallets work, or try an example conversion with fixed sample prices.</p><div className="mt-3 flex flex-wrap gap-2"><a className={subtle} href="#resources">Read the guides</a><a className={subtle} href="#explore">Try the converter</a></div></section>
            <section className={`${card} mt-3 p-4`}><h2 className="font-display text-xl font-bold">What the beta keeps</h2><p className={`mt-2 text-sm leading-6 ${secondary}`}>Balances and activity stay in this browser session and reset when you reload. GSBcoin doesn’t accept payments, hold deposits, or send real payouts.</p></section>
          </>}
        </>}
      </main>
      <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-0 z-20 mx-auto grid w-full max-w-[450px] grid-cols-4 gap-1 border border-[#49313b] bg-[#1e141d] px-2 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] shadow-[0_-5px_25px_#11070db0]">
        {nav.map(label => <a key={label} href={`#${label}`} onClick={() => setNotice('')} aria-current={label === page ? 'page' : undefined} className="flex min-h-[53px] flex-col items-center justify-center gap-0.5 rounded-md border-t-2 border-transparent text-sm font-bold text-[#ddbac6] capitalize hover:bg-[#34222d] aria-[current=page]:border-[#ff5965] aria-[current=page]:bg-[#42202d] aria-[current=page]:text-[#ffbdc2]"><Glyph name={label} size={20}/>{label}</a>)}
      </nav>
      {panel && <Modal title={panel} close={close}>
        {selected ? <><p className="text-sm leading-6 text-[#d1b6bf]">Spend {money(selected.price * 100)} in test credits to activate this bot. The 60-claim simulated total is {money(selected.price * 200)}.</p><p className="my-3 text-sm font-bold">Beta wallet: <AnimatedMoney value={wallet}/></p><button className={`${button} w-full`} onClick={activate}>Confirm activation</button>{wallet < selected.price * 100 && <button className={`${subtle} mt-2 w-full`} onClick={() => { setSelected(null); open('Top up') }}>Add test credits</button>}</>
        : panel === 'Top up' || panel === 'Withdraw' ? <form onSubmit={transfer}><p className="text-sm leading-6 text-[#d1b6bf]">{panel === 'Top up' ? 'Add play credit to your beta wallet. Do not enter payment details.' : `Simulate a withdrawal from your payout wallet. Available: ${money(payout)}. No money will be sent.`}</p><label className="mt-4 block text-sm font-bold">Test amount (PHP)<input className={input} type="number" min=".01" max="100000" step=".01" required value={amount} onChange={event => { setAmount(event.target.value); setError('') }}/></label><button className={`${button} mt-4 w-full`}>{panel === 'Top up' ? 'Add test credits' : 'Simulate withdrawal'}</button></form>
        : panel === 'Daily check-in' ? <><p className="text-sm text-[#d1b6bf]">Available once per calendar day in this session.</p><p className="my-3 font-display text-2xl font-bold">{claimed ? 'Already claimed today' : <AnimatedMoney value={reward}/>}</p><button className={`${button} w-full`} disabled={claimed || reward <= 0} onClick={claim}>{claimed ? 'Check back tomorrow' : reward > 0 ? 'Claim test rewards' : 'No active bots'}</button></>
        : panel === 'My fleet' ? <ul className="space-y-2">{fleet.map(bot => <li key={bot.id} className="rounded-xl border border-[#563945] p-3 text-sm"><strong>{bots[bot.level - 1].name} · L{bot.level}</strong><p className="mt-1 text-[#d1b6bf]">{bot.claims} of 60 daily claims · {bot.claims === 60 ? 'Complete' : `Next: ${money(nextAmount(bot))}`}</p></li>)}</ul>
        : panel === 'Payout wallet' ? <><p className="text-sm text-[#d1b6bf]">Available simulated rewards</p><p className="mt-1 font-display text-3xl font-bold"><AnimatedMoney value={payout}/></p><button className={`${button} mt-4 w-full`} onClick={() => open('Withdraw')}>Withdraw test credits</button></>
        : panel === 'Top-up history' || panel === 'Withdrawal history' || panel === 'Activity' ? <>{entries.length ? <ul className="divide-y divide-[#563945]">{entries.map((entry, index) => <li key={index} className="flex flex-wrap justify-between gap-1 py-3 text-sm"><div><strong>{entry.kind}</strong><p className="text-[#d1b6bf]">{entry.detail} · {new Date(entry.date).toLocaleDateString()}</p></div><strong>{money(entry.amount)}</strong></li>)}</ul> : <p className="text-sm text-[#d1b6bf]">No entries yet. Simulated actions will appear here.</p>}</>
        : panel === 'Edit profile' ? <form onSubmit={event => { event.preventDefault(); if (!draft.trim()) return setError('Enter a display name.'); setName(draft.trim()); setNotice('Beta profile updated.'); close() }}><label className="block text-sm font-bold">Display name<input className={input} value={draft} maxLength={28} required onChange={event => setDraft(event.target.value)}/></label><button className={`${button} mt-4 w-full`}>Save display name</button></form>
        : panel === 'Reset beta balances' ? <><p className={`text-sm leading-6 ${secondary}`}>Reset both wallets to ₱0.00, clear your activity, and restore the starter Beacon. Your display name stays the same.</p><button className={`${button} mt-4 w-full`} onClick={() => { setWallet(0); setPayout(0); setFleet([{ id: 0, level: 1, claims: 0 }]); setHistory([]); setLastClaim(''); setNotice('Beta balances and activity reset.'); close() }}>Confirm reset</button></>
        : panel === 'Log out' ? <><p className="text-sm text-[#d1b6bf]">End the beta session. You can resume while this page is open.</p><button className={`${button} mt-4 w-full`} onClick={() => { setSignedIn(false); close() }}>End beta session</button></>
        : panel === 'Messages' ? <div className="rounded-xl bg-[#301d29] p-3 text-sm"><strong>Beacon is online</strong><p className="mt-1 leading-6 text-[#d1b6bf]">Your starter Beacon is ready for a daily check-in. All balances are simulated.</p></div>
        : panel === 'Support' ? <><p className="text-sm leading-6 text-[#d1b6bf]">For help with the beta, start with the asset and wallet guides. Never share passwords or payment information.</p><a className={`${subtle} mt-3 w-full`} href="#resources" onClick={close}>Open guides</a></>
        : panel === 'About GSBcoin' ? <><p className="text-sm leading-6 text-[#d1b6bf]">GSBcoin is a mobile beta for testing fleets and daily claims. It does not handle deposits, investments or payouts.</p><a className={`${subtle} mt-3 w-full`} href="#about" onClick={close}>More about GSBcoin</a></>
        : panel === 'Change password' ? <p className="text-sm leading-6 text-[#d1b6bf]">The beta has no accounts or passwords to change. Do not enter real credentials.</p>
        : <p className="text-sm leading-6 text-[#d1b6bf]">This is a mobile website, not a downloadable app. To keep it handy, check your mobile browser’s menu for “Add to Home Screen.”</p>}
        {error && <p role="alert" className="mt-3 text-sm font-bold text-[#ff9eaa]">{error}</p>}
      </Modal>}
    </div>
  </div>
}
