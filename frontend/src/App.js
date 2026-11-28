import React, { useMemo, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation, useParams } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Search, Gamepad2, BookOpen, Newspaper, Star, ShieldCheck, ChevronRight, Menu, X, Sparkles, Compass, Puzzle, CarFront, Swords, Trophy, Info, Mail, ArrowUpRight } from "lucide-react";
import "./App.css";

const SITE = "https://newyono.games";
const categories = [
  { name: "Action", icon: Swords, description: "Fast-paced challenges and combat" },
  { name: "Adventure", icon: Compass, description: "Explore worlds and stories" },
  { name: "Puzzle", icon: Puzzle, description: "Logic, patterns and brain games" },
  { name: "Racing", icon: CarFront, description: "Driving and racing experiences" },
  { name: "Strategy", icon: Trophy, description: "Plan, build and compete" },
  { name: "Casual", icon: Gamepad2, description: "Easy-to-pick-up games" },
];

function SEO({ title, description, path = "" }) {
  const canonical = SITE + path;
  return <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <meta property="og:site_name" content="NewYono.games" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta name="twitter:card" content="summary" />
  </Helmet>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Games", "/games/"], ["Reviews", "/reviews/"], ["News", "/news/"], ["Guides", "/guides/"]];
  return <header className="site-header">
    <div className="header-inner">
      <Link to="/" className="brand" aria-label="NewYono.games home"><span className="brand-mark"><Gamepad2 size={22}/></span><span>NewYono<span className="brand-dot">.</span>games</span></Link>
      <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} to={href} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <Link className="header-cta" to="/games/">Explore games <ArrowUpRight size={16}/></Link>
      <button className="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="footer-top">
      <div><Link to="/" className="brand footer-brand"><span className="brand-mark"><Gamepad2 size={20}/></span><span>NewYono<span className="brand-dot">.</span>games</span></Link><p>A growing directory for discovering free-to-play games, independent reviews, practical guides and verified gaming updates.</p></div>
      <div className="footer-links"><strong>Explore</strong><Link to="/games/">All games</Link><Link to="/reviews/">Reviews</Link><Link to="/news/">Gaming news</Link><Link to="/guides/">Guides</Link></div>
      <div className="footer-links"><strong>Information</strong><Link to="/about/">About</Link><Link to="/contact/">Contact</Link><Link to="/privacy-policy/">Privacy policy</Link><Link to="/disclaimer/">Disclaimer</Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} NewYono.games</span><span>Independent gaming information. Always check official sources.</span></div>
  </footer>;
}

function Shell({ children }) { return <><Header/><main>{children}</main><Footer/></>; }

function SectionTitle({ eyebrow, title, text, action }) {
  return <div className="section-title"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>{action}</div>;
}

function Home() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("All");
  const results = useMemo(() => categories.filter(c => (selected === "All" || c.name === selected) && (!query || (c.name + " " + c.description).toLowerCase().includes(query.toLowerCase()))), [query, selected]);
  return <Shell>
    <SEO title="NewYono.games – Free Android Games, Reviews, News & Guides" description="Discover free-to-play Android games with independent reviews, helpful gaming guides, and carefully checked gaming news on NewYono.games."/>
    <section className="hero">
      <div className="hero-copy"><span className="hero-kicker"><Sparkles size={15}/> YOUR NEXT GAME STARTS HERE</span><h1>Find games worth<br/><em>your time.</em></h1><p>Explore free-to-play games, read honest reviews, catch up on gaming updates and learn with practical guides.</p><div className="hero-actions"><Link className="button button-primary" to="/games/">Browse games <ChevronRight size={17}/></Link><Link className="button button-quiet" to="/guides/">Read gaming guides</Link></div><div className="trust-line"><span><ShieldCheck size={16}/> Clear information</span><span><Star size={16}/> Independent reviews</span></div></div>
      <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-console"><Gamepad2 size={104} strokeWidth={1.2}/></div><span className="art-chip chip-one">PLAY</span><span className="art-chip chip-two">DISCOVER</span><span className="art-spark">✦</span></div>
    </section>
    <section className="content-section search-section">
      <div className="search-box"><Search size={20}/><input aria-label="Search categories" placeholder="Search game categories..." value={query} onChange={e=>setQuery(e.target.value)}/>{query && <button onClick={()=>setQuery("")} aria-label="Clear search"><X size={17}/></button>}</div>
      <div className="filter-row"><span>Browse by category</span><div>{["All", ...categories.map(c=>c.name)].map(x=><button key={x} className={selected===x?"filter active":"filter"} onClick={()=>setSelected(x)}>{x}</button>)}</div></div>
      <div className="category-grid">{results.map(c=>{const Icon=c.icon;return <Link className="category-card" key={c.name} to={"/category/"+c.name.toLowerCase()+"/"}><span className="category-icon"><Icon size={23}/></span><strong>{c.name} games</strong><p>{c.description}</p><ChevronRight className="category-arrow" size={18}/></Link>})}{results.length===0&&<p className="empty-note">No categories match that search. Try another word.</p>}</div>
    </section>
    <section className="content-section editorial-band"><SectionTitle eyebrow="THE NEWYONO APPROACH" title="More than a list of game links" text="We are building a useful place to compare game experiences, understand what you are installing and find practical answers."/><div className="feature-grid"><article><span><Gamepad2/></span><h3>Discover</h3><p>Browse games by genre and find clear listing information before you install.</p></article><article><span><Star/></span><h3>Understand</h3><p>Read reviews that explain gameplay, controls, strengths and limitations.</p></article><article><span><BookOpen/></span><h3>Get better</h3><p>Use straightforward guides for setup, settings, performance and troubleshooting.</p></article></div></section>
    <section className="content-section latest-section"><SectionTitle eyebrow="EDITORIAL DESK" title="Reviews, news & guides" text="Useful gaming information, with facts checked before publication."/><div className="editorial-grid"><Link to="/reviews/" className="editorial-card"><span className="editorial-icon"><Star/></span><div><small>REVIEWS</small><h3>How we review games</h3><p>Our review checklist and rating approach.</p></div><ChevronRight/></Link><Link to="/news/" className="editorial-card"><span className="editorial-icon"><Newspaper/></span><div><small>NEWS</small><h3>Gaming updates</h3><p>Updates will be added after verification.</p></div><ChevronRight/></Link><Link to="/guides/" className="editorial-card"><span className="editorial-icon"><BookOpen/></span><div><small>GUIDES</small><h3>Practical gaming guides</h3><p>Helpful tips for players and beginners.</p></div><ChevronRight/></Link></div></section>
    <section className="bottom-cta"><div><span className="eyebrow">BUILT FOR PLAYERS</span><h2>Good games. Clear information.</h2><p>NewYono.games is growing into a carefully curated gaming resource.</p></div><Link className="button button-primary" to="/about/">About the website <ChevronRight size={17}/></Link></section>
  </Shell>;
}

function GamesPage() {
 return <Shell><SEO title="Free Android Games Directory | NewYono.games" description="Browse the NewYono.games directory of free-to-play Android games. Game listings are added after their details and official sources are checked." path="/games/"/><PageIntro eyebrow="GAME DIRECTORY" title="Explore free Android games" text="Browse by genre and discover games with clear information about gameplay, developer, device compatibility and official sources."/><div className="notice-panel"><ShieldCheck/><div><strong>Carefully checked listings</strong><p>We are preparing the first game listings. We will only publish entries when the game details and official source can be verified.</p></div></div><div className="category-grid page-category-grid">{categories.map(c=>{const I=c.icon;return <Link className="category-card" to={"/category/"+c.name.toLowerCase()+"/"} key={c.name}><span className="category-icon"><I/></span><strong>{c.name} games</strong><p>{c.description}</p><ChevronRight className="category-arrow"/></Link>})}</div></Shell>;
}

function CategoryPage(){const {slug}=useParams();const name=(slug||"").replace(/-/g," ").replace(/\b\w/g,c=>c.toUpperCase());return <Shell><SEO title={name+" Games – Free-to-Play Picks | NewYono.games"} description={"Explore "+name.toLowerCase()+" games in the NewYono.games directory. Listings are reviewed for accurate game details and official sources."} path={"/category/"+slug+"/"}/><PageIntro eyebrow="GAME CATEGORY" title={name+" games"} text={"Discover free-to-play "+name.toLowerCase()+" games, with useful details and clear source links as listings are verified."}/><div className="notice-panel"><Info/><div><strong>Listings are being curated</strong><p>We are checking game availability, publisher details and official store links before adding titles to this category.</p><Link to="/games/">Browse all categories <ChevronRight size={15}/></Link></div></div></Shell>}

function PageIntro({eyebrow,title,text}){return <section className="page-intro"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p></section>}

const pages = {
 "/reviews/": {title:"Game reviews",eyebrow:"INDEPENDENT REVIEWS",desc:"Our reviews focus on real gameplay experience and practical details.",body:[["What we look at","Gameplay loop, controls, learning curve, graphics, sound, performance and accessibility."],["What our reviews mean","We explain who may enjoy a game, what works well and where it may fall short. We do not promise rewards, earnings or guaranteed outcomes."],["How ratings work","A rating will only be shown when a reviewer has enough hands-on experience to support it. Sponsored placements will not be presented as independent reviews."]]},
 "/news/": {title:"Gaming news & updates",eyebrow:"THE LATEST",desc:"A place for carefully checked gaming announcements, release updates and industry news.",body:[["Verified before publishing","News posts will link to original announcements or reliable sources and show their publication date."],["No invented updates","We will not publish rumours as confirmed facts or generate repetitive news pages just to target keywords."],["Corrections","If a published item contains an error, we will update it and make important corrections clear."]]},
 "/guides/": {title:"Gaming guides & how-tos",eyebrow:"LEARN & PLAY",desc:"Straightforward guides to help players install, understand and troubleshoot games.",body:[["Before installing a game","Check the publisher, supported Android version, storage needs, requested permissions and the official store listing."],["Improve game performance","Close unused apps, keep enough free storage, update Android and the game, and use graphics settings your device can handle."],["Protect your account","Use a unique password where supported, enable available account security features and never share one-time passwords."],["Avoid unsafe downloads","Do not install modified APKs or files from unknown sources. Prefer the developer's official website or a trusted app store."]]},
 "/about/": {title:"About NewYono.games",eyebrow:"WHO WE ARE",desc:"NewYono.games is an independent gaming information website for free-to-play game discovery, reviews, news and practical guides.",body:[["Our purpose","Help players make informed choices with clear, useful and responsibly presented gaming information."],["Editorial standards","We aim to verify game names, publishers, platform details and source links. We distinguish confirmed facts from opinion and disclose relevant commercial relationships."],["What we are not","NewYono.games is not a game publisher, payment service, betting platform or a promise of rewards or earnings."]]},
 "/contact/": {title:"Contact NewYono.games",eyebrow:"GET IN TOUCH",desc:"Contact the NewYono.games editorial team about corrections, suggestions or website questions.",body:[["Corrections and feedback","Please include the page URL and a short explanation of the issue so it can be reviewed."],["Game submissions","A submission does not guarantee publication. We review the game's source, publisher information, age suitability and relevant legal requirements before listing it."]]},
 "/privacy-policy/": {title:"Privacy policy",eyebrow:"YOUR PRIVACY",desc:"Privacy information for visitors to NewYono.games.",body:[["Information we collect","The website may process basic technical information required to deliver pages and protect the service. If analytics or contact forms are enabled later, this policy will be updated to explain the data involved."],["Cookies and analytics","We will disclose non-essential cookies and analytics tools before enabling them where required."],["Your choices","You can control cookies through your browser settings. Contact us with privacy questions using the website contact details once published."]]},
 "/disclaimer/": {title:"Gaming information disclaimer",eyebrow:"IMPORTANT INFORMATION",desc:"Important information about game listings, reviews, third-party websites and downloads.",body:[["Independent information","NewYono.games is an independent information directory and is not affiliated with game publishers unless explicitly stated."],["Third-party links","External websites and app stores are operated by third parties. Check their terms, privacy information, age ratings and local availability before proceeding."],["Accuracy and availability","Game features, prices, permissions, versions and availability can change. Verify current information with the publisher or official store."],["Responsible play","This website does not promote betting, gambling, real-money gaming or guaranteed financial returns."]]}
};

function EditorialPage(){const location=useLocation();const page=pages[location.pathname]||pages["/about/"];return <Shell><SEO title={page.title+" | NewYono.games"} description={page.desc} path={location.pathname}/><PageIntro eyebrow={page.eyebrow} title={page.title} text={page.desc}/><div className="prose-card">{page.body.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}</div></Shell>}

function NotFound(){return <Shell><SEO title="Page not found | NewYono.games" description="The page you are looking for could not be found." path="/404/"/><PageIntro eyebrow="404" title="This page is off the map" text="The page may have moved or may not exist yet."/><Link className="button button-primary back-home" to="/">Back to home <ChevronRight size={17}/></Link></Shell>}

function App(){return <HelmetProvider><BrowserRouter><Routes><Route path="/" element={<Home/>}/><Route path="/games/" element={<GamesPage/>}/><Route path="/category/:slug/" element={<CategoryPage/>}/>{Object.keys(pages).map(path=><Route key={path} path={path} element={<EditorialPage/>}/>)}<Route path="*" element={<NotFound/>}/></Routes></BrowserRouter></HelmetProvider>}
export default App;
