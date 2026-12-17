import { useEffect, useState } from 'react'
import MobileDashboard from './MobileDashboard'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'features', label: 'Features' },
  { id: 'resources', label: 'Resources' },
] as const

const features = [
  { icon: 'globe', title: 'Digital assets', description: 'Start with the basics: what digital assets are and how they can be transferred and held.', target: 'assets' },
  { icon: 'grid', title: 'Asset explorer', description: 'Compare sample assets and try a conversion without connecting a wallet or moving funds.', target: 'explore' },
  { icon: 'shield', title: 'Wallet security', description: 'Learn how to protect recovery phrases and what to check before confirming a transaction.', target: 'security' },
] as const

const resources = [
  { id: 'assets', title: 'What is a digital asset?', description: 'A digital asset is something of value recorded electronically. Some digital assets use a blockchain, a shared record that tracks ownership and transfers.' },
  { id: 'wallets', title: 'What does a wallet do?', description: 'A wallet manages the keys you use to access assets and authorize transactions. The assets themselves are recorded on the network, not stored inside the wallet app.' },
  { id: 'security', title: 'How do I keep a wallet safe?', description: 'Keep your recovery phrase private and offline, verify the recipient address and network, and never authorize a transaction you do not understand.' },
  { id: 'preview', title: 'Can I make a real transaction here?', description: 'No. GSBcoin is a prototype. The explorer uses fixed sample prices and does not connect to wallets, hold funds, or send transactions.' },
]

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
    diagonal: <><path d="M6 18 18 6"/><path d="M8 6h10v10"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
    shield: <><path d="m12 3 8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/></>,
    menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
    close: <path d="m6 6 12 12M6 18 18 6"/>,
    plus: <path d="M5 12h14M12 5v14"/>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Mark({ className }: { className?: string }) {
  return <svg className={className} width="36" height="38" viewBox="0 0 42 44" fill="none" aria-hidden="true">
    <path d="M21 1 40 12v20L21 43 2 32V12L21 1Z" stroke="currentColor" strokeWidth="2"/>
    <path d="m30 15-9-5-11 6v12l11 6 11-6v-8H21v5h5v1l-5 3-6-4v-7l6-3 5 3z" fill="currentColor"/>
    <path d="M2 12l6 3m26 14 6 3M21 1v5m0 32v5" stroke="currentColor" strokeWidth="2"/>
  </svg>
}

function CoinArt() {
  return <svg viewBox="0 0 640 550" className="block w-full" aria-hidden="true">
    <defs>
      <radialGradient id="halo"><stop stopColor="#d80922" stopOpacity=".43"/><stop offset=".63" stopColor="#850617" stopOpacity=".3"/><stop offset="1" stopColor="#850617" stopOpacity="0"/></radialGradient>
      <linearGradient id="face" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#491018"/><stop offset=".42" stopColor="#180b10"/><stop offset=".7" stopColor="#2e0a11"/><stop offset="1" stopColor="#81121e"/></linearGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#ff9c9e"/><stop offset=".23" stopColor="#ff333e"/><stop offset=".5" stopColor="#6a0c18"/><stop offset=".75" stopColor="#ff3e49"/><stop offset="1" stopColor="#ff8585"/></linearGradient>
      <linearGradient id="symbol" x1="0" y1="0" x2=".7" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#ffb4b1"/><stop offset=".4" stopColor="#ff4348"/><stop offset="1" stopColor="#ad1027"/></linearGradient>
      <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" stroke="#9c3542" strokeOpacity=".24" fill="none"/></pattern>
      <pattern id="engraving" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 5 0" stroke="#ff6870" strokeOpacity=".15" strokeWidth="1"/></pattern>
      <mask id="grid-mask"><ellipse cx="325" cy="274" rx="310" ry="250" fill="url(#grid-fade)"/></mask>
      <radialGradient id="grid-fade"><stop stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
      <filter id="glow" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="10"/></filter>
    </defs>
    <ellipse cx="329" cy="271" rx="315" ry="268" fill="url(#halo)"/>
    <rect width="640" height="550" fill="url(#grid)" mask="url(#grid-mask)"/>
    <g fill="none">
      <circle cx="324" cy="270" r="225" stroke="#87303a" strokeDasharray="2 8"/>
      <circle cx="324" cy="270" r="206" stroke="#713039" strokeOpacity=".62"/>
      <path d="M324 64a206 206 0 0 1 189 124m-189 288a206 206 0 0 1-189-124" stroke="#dc3544" strokeOpacity=".72"/>
      <path d="M54 270h537M324 22v497" stroke="#b14b54" strokeOpacity=".42" strokeDasharray="3 8"/>
      <path d="M63 144v-25h25m488 0h25v25M63 397v25h25m488 0h25v-25" stroke="#ae4250" strokeOpacity=".75"/>
      <ellipse cx="324" cy="275" rx="271" ry="85" transform="rotate(-19 324 275)" stroke="#932431" strokeOpacity=".7"/>
    </g>
    <g transform="translate(324 268) rotate(-23) scale(.83 1)">
      <ellipse cy="147" rx="137" ry="33" fill="#f32b3e" opacity=".35" filter="url(#glow)"/>
      {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={14 - i * 1.06} cy={16 - i * 1.2} r="160" fill="#400910" stroke="url(#metal)" strokeWidth=".95"/>)}
      <circle r="158" fill="url(#face)" stroke="url(#metal)" strokeWidth="3"/>
      <circle r="151" fill="none" stroke="#fc666e" strokeWidth="4" strokeDasharray="1 5" opacity=".77"/>
      <circle r="139" fill="url(#engraving)" stroke="url(#metal)" strokeWidth="1.5"/>
      <circle r="126" fill="url(#face)" stroke="#bc3542" strokeWidth="1"/>
      <circle r="117" fill="none" stroke="#7f2934" strokeDasharray="2 5"/>
      <path d="M0-94 82-47v94L0 94l-82-47v-94z" fill="#8d101f" fillOpacity=".23" stroke="#f52e44" strokeWidth="4" filter="url(#glow)"/>
      <path d="M0-94 82-47v94L0 94l-82-47v-94z" fill="#150912" stroke="url(#metal)" strokeWidth="3.5"/>
      <path d="M0-81 70-40v80L0 81l-70-41v-80z" fill="url(#engraving)" stroke="#8b2534"/>
      <path d="m39-42-39-22-50 29v68L0 62l52-29V-5H-3v18h34v9L0 40l-29-17v-46L0-40l25 14z" fill="#460913" transform="translate(4 5)"/>
      <path d="m39-42-39-22-50 29v68L0 62l52-29V-5H-3v18h34v9L0 40l-29-17v-46L0-40l25 14z" fill="url(#symbol)" stroke="#ff797c" strokeWidth="1.1"/>
      <g fill="#ff747a"><circle cy="-104" r="3"/><circle cy="104" r="3"/><circle cx="94" r="3"/><circle cx="-94" r="3"/></g>
    </g>
    <path d="M81 358c87 12 231-16 373-80 50-22 84-45 111-68" fill="none" stroke="#fd4650" strokeOpacity=".7"/>
    <g fill="#ff646c"><circle cx="81" cy="358" r="3"/><circle cx="565" cy="210" r="3"/><circle cx="149" cy="161" r="3"/><circle cx="504" cy="367" r="3"/></g>
    <g fill="#dd9da2" fontFamily="monospace" fontSize="15" letterSpacing="2"><text x="65" y="105">FIG / 01</text><text x="460" y="451">GSB / DIGITAL</text></g>
  </svg>
}

const shell = 'mx-auto w-full max-w-[1296px] px-5 sm:px-9 xl:px-12'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#ff4249] px-5 text-sm font-bold text-[#16070a] transition-colors hover:bg-[#ff7478]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-[#50323a] bg-[#180f15] px-5 text-sm font-semibold text-[#fff2f3] transition-colors hover:border-[#ff6269]'
const muted = 'text-[#c8b3bb]'

function Brand() {
  return <a href="#home" className="inline-flex min-h-11 items-center gap-2.5" aria-label="GSBcoin home"><Mark className="text-[#ff4249]"/><span className="font-display text-2xl font-bold tracking-[-.055em]">GSB<span className="text-[#ff656a]">coin</span></span></a>
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-2.5 font-mono text-sm font-medium tracking-[.13em] text-[#ff777c]"><span className="size-1.5 bg-[#ff5058] shadow-[0_0_12px_#ff4249]"/>{children}</span>
}

function FeatureCards() {
  return <div className="grid gap-4 md:grid-cols-3">{features.map((item, index) => <a key={item.title} href={item.target === 'explore' ? '#explore' : `#resources/${item.target}`} className="group flex min-h-52 flex-col rounded-lg border border-[#39252e] bg-[#160f16] p-5 transition-colors hover:border-[#e75260] sm:p-6">
    <div className="flex items-start justify-between"><span className="grid size-11 place-items-center rounded-md border border-[#64313b] bg-[#2a141d] text-[#ff777d]"><Icon name={item.icon}/></span><span className="font-mono text-sm tracking-wider text-[#c7a2ac]">0{index + 1}</span></div>
    <h3 className="mt-5 flex items-center justify-between gap-2 font-display text-xl font-bold">{item.title}<span className="text-[#ff737a] transition-transform group-hover:translate-x-1"><Icon name="diagonal" size={17}/></span></h3>
    <p className={`mt-2 text-sm leading-relaxed ${muted}`}>{item.description}</p>
  </a>)}</div>
}

function Home() {
  return <>
    <section className="relative isolate overflow-hidden border-b border-[#382029] bg-[#100a10]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_73%_46%,#320d17_0%,transparent_63%)]"/>
      <div className={`${shell} grid items-center gap-2 pt-12 pb-6 md:min-h-[560px] md:grid-cols-[.95fr_1.05fr] md:py-5`}>
        <div className="relative z-10 md:py-12">
          <div className="mb-6 inline-flex rounded-sm border border-[#60303a] bg-[#231018] px-3 py-2"><Kicker>THE DIGITAL ASSET HUB</Kicker></div>
          <h1 className="max-w-[650px] font-display text-[clamp(2.8rem,6vw,5.25rem)] leading-[.95] font-bold tracking-[-.075em]">A sharper way to explore <span className="block text-[#ff4c55]">digital assets.</span></h1>
          <p className={`mt-6 max-w-[440px] text-base leading-7 sm:text-lg ${muted}`}>Get to know digital assets, try a sample conversion, and learn how wallets work. All in one place.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#explore" className={primary}>Launch explorer <Icon name="arrow" size={18}/></a><a href="#about" className={secondary}>About GSBcoin</a></div>
        </div>
        <div className="relative mx-auto w-full max-w-[640px] md:w-[108%] md:max-w-none"><CoinArt/></div>
      </div>
    </section>
    <div className="border-b border-[#35242c] bg-[#150d14]">
      <div className={`${shell} grid divide-y divide-[#39252e] sm:grid-cols-3 sm:divide-x sm:divide-y-0`}>
        {([{ label: 'Digital asset education', icon: 'globe' }, { label: 'Interactive explorer', icon: 'grid' }, { label: 'Wallet safety guides', icon: 'shield' }]).map(item => <div className="flex min-h-[59px] items-center gap-3 py-3 text-sm font-medium text-[#ead8dd] sm:justify-center" key={item.label}><span className="text-[#ff6a73]"><Icon name={item.icon} size={18}/></span>{item.label}</div>)}
      </div>
    </div>
    <section className={`${shell} pt-14 pb-18 sm:pt-16`}>
      <Kicker>01 / THE PLATFORM</Kicker>
      <div className="mt-3 mb-7 flex flex-wrap items-end justify-between gap-x-5 gap-y-2"><h2 className="font-display text-4xl leading-tight font-bold tracking-[-.06em] sm:text-5xl">Explore the ecosystem<span className="text-[#ff535b]">.</span></h2><a href="#features" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#ff858a] hover:underline">View all features <Icon name="arrow" size={17}/></a></div>
      <FeatureCards/>
    </section>
  </>
}

function Interior({ number, label, title, description, children }: { number: string; label: string; title: string; description: string; children: React.ReactNode }) {
  return <section className="flex-1 bg-[radial-gradient(ellipse_at_75%_0%,#32111b_0%,transparent_57%)]"><div className={`${shell} py-14 sm:py-20`}>
    <Kicker>{number} / {label}</Kicker><h1 className="mt-4 max-w-4xl font-display text-[clamp(2.65rem,6vw,5rem)] leading-[1.03] font-bold tracking-[-.07em]">{title}<span className="text-[#ff535b]">.</span></h1><p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${muted}`}>{description}</p>
    <div className="mt-9">{children}</div>
  </div></section>
}

const assets = [
  { symbol: 'BTC', name: 'Bitcoin', price: 65000 },
  { symbol: 'ETH', name: 'Ethereum', price: 3200 },
  { symbol: 'USDC', name: 'USD Coin', price: 1 },
]
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const field = 'mt-2 min-h-12 w-full rounded-md border border-[#63414c] bg-[#110b11] px-3 text-base text-[#fff2f3]'

function Explorer() {
  const [symbol, setSymbol] = useState(assets[0].symbol)
  const [amount, setAmount] = useState('1')
  const asset = assets.find(item => item.symbol === symbol) ?? assets[0]
  const value = Number(amount) * asset.price
  return <Interior number="04" label="EXPLORER" title="Asset explorer" description="Compare fixed sample prices and estimate an asset’s value in US dollars. This preview does not use live prices or perform transactions.">
    <div className="grid max-w-4xl gap-5 md:grid-cols-2">
      <div className="rounded-lg border border-[#50323a] bg-[#190f17] p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold">Sample assets</h2>
        <div className="mt-4 grid gap-2">{assets.map(item => <button type="button" key={item.symbol} aria-pressed={item.symbol === symbol} onClick={() => setSymbol(item.symbol)} className="flex min-h-12 flex-wrap items-center justify-between gap-x-3 rounded-md border border-[#50323a] px-3 py-2 text-left text-sm hover:border-[#ff858a] aria-pressed:border-[#ff858a] aria-pressed:bg-[#32151e]"><span>{item.name} <span className="text-[#e19da6]">{item.symbol}</span></span><strong>{usd.format(item.price)}</strong></button>)}</div>
      </div>
      <div className="rounded-lg border border-[#50323a] bg-[#190f17] p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold">USD converter</h2>
        <div className="mt-4 grid grid-cols-2 gap-3"><label className="text-sm">Amount<input className={field} type="number" min="0" step="any" value={amount} onChange={event => setAmount(event.target.value)}/></label><label className="text-sm">Asset<select className={field} value={symbol} onChange={event => setSymbol(event.target.value)}>{assets.map(item => <option key={item.symbol}>{item.symbol}</option>)}</select></label></div>
        <p className="mt-5 text-sm text-[#dfafb8]">Estimated value</p><output className="mt-1 block min-w-0 [overflow-wrap:anywhere] font-display text-3xl font-bold" aria-live="polite">{amount !== '' && Number.isFinite(value) && value >= 0 ? usd.format(value) : '—'}</output>
      </div>
    </div>
  </Interior>
}

function App() {
  const getRoute = () => window.location.hash.slice(1) || (window.location.pathname.replace(/^\/|\/$/g, '') || 'bots')
  const [route, setRoute] = useState(getRoute)
  const [menu, setMenu] = useState(false)
  const [page, topic] = route.split('/')
  useEffect(() => {
    const onHash = () => {
      setRoute(getRoute())
      setMenu(false)
      window.scrollTo(0, 0)
      window.requestAnimationFrame(() => document.querySelector<HTMLElement>('main:not([hidden] main)')?.focus({ preventScroll: true }))
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const mobile = ['home', 'bots', 'about', 'me'].includes(page)
  const nav = (mobile = false) => links.map(link => <a key={link.id} onClick={() => setMenu(false)} href={`#${link.id}`} aria-current={page === link.id ? 'page' : undefined} className={`inline-flex min-h-11 items-center border-b px-3 text-sm font-semibold hover:text-[#ff858a] ${mobile ? 'w-full' : ''} ${page === link.id ? 'border-[#ff535b] text-[#ff858a]' : 'border-transparent text-[#d5bec6]'}`}>{link.label}</a>)
  return <>
    <div hidden={!mobile}><MobileDashboard page={page}/></div>
    {!mobile && <div className="flex min-h-screen flex-col bg-[#100c13] text-[#fff3f5]">
    <a href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }} className="sr-only z-50 bg-[#ff4249] p-3 text-black focus:not-sr-only focus:absolute">Skip to content</a>
    <header className="relative z-20 border-b border-[#38252c] bg-[#120d14]">
      <div className={`${shell} flex min-h-[73px] items-center justify-between gap-4`}>
        <Brand/><nav className="hidden items-center gap-3 md:flex lg:gap-5" aria-label="Main navigation">{nav()}</nav>
        <a className={`${primary} hidden md:inline-flex`} href="#explore">Open explorer <Icon name="diagonal" size={17}/></a>
        <button type="button" className="grid size-11 place-items-center rounded border border-[#50323a] md:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'}/></button>
      </div>
      <nav hidden={!menu} id="mobile-nav" className={`${shell} space-y-1 border-t border-[#38252c] py-3 md:hidden`} aria-label="Mobile navigation">{nav(true)}<a href="#explore" onClick={() => setMenu(false)} className={`${primary} mt-2`}>Open explorer <Icon name="diagonal" size={17}/></a></nav>
    </header>
    <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
      {page === 'home' ? <Home/> : page === 'about' ? <Interior number="02" label="ABOUT" title="About GSBcoin" description="GSBcoin is a digital asset education prototype with a sample explorer and practical wallet safety guides.">
        <div className="grid max-w-4xl gap-4 sm:grid-cols-2">{[{ title: 'Learn the essentials', copy: 'Find out what digital assets are, what a wallet does, and how to check a transaction before approving it.', href: '#resources' }, { title: 'Try it out', copy: 'Select an asset and change the amount to see a sample USD conversion. No wallet or account is needed.', href: '#explore' }].map(item => <a key={item.title} href={item.href} className="rounded-lg border border-[#50323a] bg-[#190f17] p-6 hover:border-[#ff858a]"><h2 className="flex items-center justify-between gap-3 font-display text-xl font-bold">{item.title}<Icon name="diagonal"/></h2><p className={`mt-3 leading-relaxed ${muted}`}>{item.copy}</p></a>)}</div>
      </Interior> : page === 'features' ? <Interior number="01" label="THE PLATFORM" title="Explore the ecosystem" description="Learn the basics, try a sample asset conversion, or brush up on wallet safety."><FeatureCards/></Interior> : page === 'resources' ? <Interior number="03" label="RESOURCES" title="Digital asset guides" description="Straightforward answers to common questions about assets, wallets, and this preview.">
        <div className="max-w-3xl space-y-3">{resources.map(item => <details key={`${topic ?? ''}-${item.id}`} open={topic === item.id ? true : undefined} className="group rounded-lg border border-[#50323a] bg-[#190f17]"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 font-semibold marker:hidden">{item.title}<span className="text-[#ff858a] group-open:rotate-45"><Icon name="plus"/></span></summary><p className={`px-5 pb-5 leading-7 ${muted}`}>{item.description}</p></details>)}</div>
      </Interior> : page === 'explore' ? <Explorer/> : <Interior number="404" label="NOT FOUND" title="Page not found" description="That page isn’t available in this preview."><a href="#home" className={primary}>Back home <Icon name="arrow"/></a></Interior>}
    </main>
    <footer className="border-t border-[#38252c] bg-[#120d14]"><div className={`${shell} flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6`}><Brand/><p className={`text-sm ${muted}`}>Prototype · Sample data only · No transactions</p><a href="#resources/preview" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#ff858a] hover:underline">About this preview <Icon name="diagonal" size={16}/></a></div></footer>
    </div>}
  </>
}

export default App
