import { useState, useEffect, useMemo } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { Star, BadgeCheck, Download, Gift, ArrowLeft, ShieldCheck, Zap, Wifi, Sparkles, CheckCircle2, Search, X, Flame, Home } from "lucide-react";
import { toast } from "sonner";
import api, { API, resolveUrl } from "@/lib/api";
import SEOHead from "@/components/SEOHead";
import AppIcon from "@/components/AppIcon";
import RippleButton from "@/components/RippleButton";
import SiteFooter from "@/components/SiteFooter";
import FaqSection from "@/components/FaqSection";
import AppCard from "@/components/AppCard";
import HowToInstallSection from "@/components/HowToInstallSection";
import { Input } from "@/components/ui/input";

function normalize(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "");
}

function getOrderedSimilarApps(allApps, currentAppId) {
  if (!allApps || allApps.length === 0) return [];
  
  const seen = new Set();
  let list = [];
  
  for (const a of allApps) {
    if (String(a.id) === String(currentAppId)) continue;
    const normName = normalize(a.name);
    if (seen.has(normName)) continue;
    seen.add(normName);
    list.push({ ...a });
  }
  
  const goldRummyIdx = list.findIndex(a => 
    normalize(a.name).includes("goldrummy") || 
    String(a.name).toLowerCase().includes("gold rummy")
  );

  let goldRummyObj = null;
  if (goldRummyIdx !== -1) {
    goldRummyObj = list.splice(goldRummyIdx, 1)[0];
  }

  const seed = String(currentAppId || "yono").split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  for (let i = list.length - 1; i > 0; i--) {
    const j = (seed + i) % (i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }

  if (goldRummyObj) {
    list.unshift(goldRummyObj);
  }

  return list;
}

export default function AppDetail() {
  const { id, slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const pathSegments = location.pathname.split("/").filter(Boolean);
  const identifier = slug || id || pathSegments[pathSegments.length - 1];

  const cachedData = typeof window !== "undefined" ? localStorage.getItem("yono_apps_perm_cache") : null;
  const parsedCache = useMemo(() => {
    try {
      return cachedData ? JSON.parse(cachedData) : null;
    } catch (e) {
      return null;
    }
  }, [cachedData]);

  const allCachedApps = useMemo(() => {
    if (!parsedCache) return [];
    const combined = [...(parsedCache.apps || []), ...(parsedCache.featured || []), ...(parsedCache.trending || [])];
    return combined;
  }, [parsedCache]);

  const initialApp = useMemo(() => {
    if (!identifier || identifier === "undefined") return null;
    const routeMatch = (item) => String(item.id) === String(identifier) || item.slug === identifier || normalize(item.name) === normalize(identifier);
    if (location.state?.app && routeMatch(location.state.app)) return location.state.app;
    return allCachedApps.find(routeMatch) || null;
  }, [location.state, allCachedApps, identifier]);

  const [app, setApp] = useState(initialApp);
  const [isLoading, setIsLoading] = useState(!initialApp);
  const [allStoreApps, setAllStoreApps] = useState(allCachedApps);
  const [similarApps, setSimilarApps] = useState(() => getOrderedSimilarApps(allCachedApps, initialApp?.id));

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    let isMounted = true;

    const fetchAppData = async () => {
      try {
        const res = await api.get("/apps?limit=100");
        if (res.data && isMounted) {
          const rawAll = [...(res.data.featured || []), ...(res.data.apps || []), ...(res.data.trending || [])];
          const all = rawAll;
          
          setAllStoreApps(all);
          localStorage.setItem("yono_apps_perm_cache", JSON.stringify(res.data));

          const found = identifier && identifier !== "undefined" ? all.find(a => String(a.id) === String(identifier) || a.slug === identifier || normalize(a.name) === normalize(identifier)) : null;
          const targetApp = found || initialApp || null;
          setApp(targetApp);
          setSimilarApps(targetApp ? getOrderedSimilarApps(all, targetApp.id) : []);
          setIsLoading(false);
        }
      } catch (e) {
        if (isMounted) {
          setApp(initialApp || null);
          setSimilarApps(initialApp ? getOrderedSimilarApps(allCachedApps, initialApp.id) : []);
          setIsLoading(false);
        }
      }
    };

    fetchAppData();

    return () => { isMounted = false; };
  }, [identifier]);

  const handleDownload = (targetApp) => {
    const currentApp = targetApp || app;
    if (!currentApp) return;

    if (!currentApp.apk_url) {
      toast.error("Download is not available yet", { description: "This listing does not currently have an APK link." });
      return;
    }
    toast.success(`Opening: ${currentApp.name}`, { description: [currentApp.size, currentApp.version].filter(Boolean).join(" • ") || "Opening app download" });
    
    if (currentApp.apk_url && currentApp.apk_url.startsWith("http")) {
      window.open(currentApp.apk_url, "_blank"); 
      api.get(`/apps/${currentApp.id}/download`).catch(() => {});
    } else {
      window.open(`${API}/apps/${currentApp.id}/download`, "_blank");
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleKeywordClick = (kw) => {
    const cleanKw = kw.replace(/apk|download|2026|app|online|india|game|games/gi, "").trim();
    navigate(`/?search=${encodeURIComponent(cleanKw)}`);
  };

  const pageDescription = app?.meta_description || app?.description || `Read the available details, version information and installation requirements for ${app?.name || "this Android app"} on NewYono.Games.`;
  const pageTitle = app?.seo_title || `${app?.name || "Android Game"} APK: Features, Version & Download`;
  const gameSchema = app ? { "@context": "https://schema.org", "@type": "SoftwareApplication", name: app.name, applicationCategory: app.category || "GameApplication", operatingSystem: app.min_android || "Android", description: pageDescription, image: (app.og_image || app.icon_url) ? ((app.og_image || app.icon_url).startsWith("http") ? (app.og_image || app.icon_url) : `https://newyono.games${(app.og_image || app.icon_url).startsWith("/") ? "" : "/"}${app.og_image || app.icon_url}`) : undefined, softwareVersion: app.version || undefined, downloadUrl: app.apk_url && app.apk_url.startsWith("http") ? app.apk_url : undefined, url: `https://newyono.games/${app.slug || app.id}` } : null;
  const faqSchema = Array.isArray(app?.faq_items) && app.faq_items.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: app.faq_items.filter(item => item.question && item.answer).map(item => ({
      "@type": "Question", name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer }
    }))
  } : null;
  const breadcrumbSchema = app ? { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://newyono.games/" }, { "@type": "ListItem", position: 2, name: app.name, item: `https://newyono.games/${app.slug || app.id}` }] } : null;

  if (isLoading && !app) return <main className="min-h-screen grid place-items-center text-sm text-gray-600">Loading game details…</main>;
  if (!app) return <><SEOHead title="Game not found | NewYono.Games" description="This game listing could not be found." noindex /><main className="min-h-screen flex flex-col items-center justify-center gap-3 px-6 text-center"><h1 className="text-2xl font-bold">Game not found</h1><p className="max-w-md text-sm text-gray-600">This game page may have been removed or its address may be incorrect. Browse the current game directory to find available listings.</p><button onClick={() => navigate("/")} className="rounded-full bg-amber-400 px-5 py-2.5 font-semibold text-black">Browse games</button></main></>;

  return (
    <div className="app-shell pb-10 bg-[#FAFAFA] text-[#111111] min-h-screen">
      <SEOHead title={pageTitle} description={pageDescription} canonical={`https://newyono.games/${app.slug || app.id}`} image={app.og_image || app.icon_url} noindex={Boolean(app.noindex || app.hidden)} structuredData={[gameSchema, breadcrumbSchema, faqSchema].filter(Boolean)} />

      <div className="sticky top-0 z-30 flex items-center justify-between bg-white/95 px-4 py-2.5 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#E5E7EB] text-[#111111] shadow-sm hover:bg-[#F1F1F1]">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="truncate font-display text-xs sm:text-sm font-bold text-[#111111]">idhr aur bhi game hai 👈🏼</span>
        </div>
        <button 
          onClick={() => navigate("/")} 
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF8E1] border border-[#FFE082] text-[#B45309] shadow-sm hover:bg-[#FFECB3]"
          title="Go to Homepage"
        >
          <Home className="h-4 w-4" />
        </button>
      </div>

      <main className="max-w-2xl mx-auto space-y-4 px-4 pt-4">
        <div className="flex items-start justify-between gap-4 rounded-[24px] border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <div className="flex items-start gap-4 min-w-0 flex-1">
            <div className="relative shrink-0">
              <AppIcon src={resolveUrl(app?.icon_url)} alt={app?.name} className="h-16 w-16 sm:h-20 sm:w-20 rounded-[18px] sm:rounded-[20px] ring-1 ring-black/5 object-cover shadow-md" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-lg sm:text-xl font-extrabold leading-tight text-[#111111]">{app?.name}</h1>
              <p className="mt-0.5 text-xs font-medium text-[#777777]">newyono.games official store</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {Number.isFinite(Number(app?.rating)) && Number(app.rating) > 0 ? <div className="flex items-center gap-1 rounded-full bg-[#FFF8E1] px-2.5 py-0.5 border border-[#FFE082]"><Star className="h-3.5 w-3.5 fill-[#FFC107] text-[#FFC107]" /><span className="text-xs font-bold text-[#111111]">{Number(app.rating).toFixed(1)}</span></div> : null}
                {app?.verified ? <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#22C55E]"><BadgeCheck className="h-4 w-4" /> Listed as verified</span> : null}
              </div>
            </div>
          </div>

          {app?.badge && app.badge !== "Auto" ? <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-800">{app.badge}</span> : null}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          {app?.updated_at ? <div className="rounded-[16px] border border-[#E5E7EB] bg-white p-3 shadow-sm"><p className="text-[10px] text-[#777777]">Updated</p><p className="mt-0.5 font-display text-xs font-bold text-[#111111]">{new Date(app.updated_at).toLocaleDateString()}</p></div> : null}
          {app?.size && app.size !== "0 MB" ? <div className="rounded-[16px] border border-[#E5E7EB] bg-white p-3 shadow-sm"><p className="text-[10px] text-[#777777]">Size</p><p className="mt-0.5 font-display text-xs font-bold text-[#111111]">{app.size}</p></div> : null}
          {app?.version ? <div className="rounded-[16px] border border-[#E5E7EB] bg-white p-3 shadow-sm"><p className="text-[10px] text-[#777777]">Version</p><p className="mt-0.5 font-display text-xs font-bold text-[#111111]">{app.version}</p></div> : null}
          {app?.min_android ? <div className="rounded-[16px] border border-[#E5E7EB] bg-white p-3 shadow-sm"><p className="text-[10px] text-[#777777]">Requirements</p><p className="mt-0.5 font-display text-xs font-bold text-[#111111]">{app.min_android}</p></div> : null}
        </div>

        {app?.signup_bonus || app?.min_withdraw ? <div className="grid grid-cols-2 gap-3">{app?.signup_bonus ? <div className="rounded-[20px] bg-amber-50 p-3.5 border border-amber-200"><p className="text-[10px] font-bold text-amber-800">Listed promotion</p><p className="font-display text-sm font-extrabold text-[#111111]">{app.signup_bonus}</p></div> : null}{app?.min_withdraw ? <div className="rounded-[20px] bg-emerald-50 p-3.5 border border-emerald-200"><p className="text-[10px] font-bold text-emerald-800">Minimum withdrawal</p><p className="font-display text-sm font-extrabold text-[#111111]">{app.min_withdraw}</p></div> : null}</div> : null}

        <div className="pt-2">
          <RippleButton 
            onClick={() => handleDownload(app)} 
            className="w-full flex items-center justify-center gap-2.5 rounded-[22px] bg-[#FFC107] py-4 text-base font-extrabold text-[#111111] shadow-[0_8px_25px_rgba(255,193,7,0.45)] hover:bg-[#FFB300] animate-pulse cursor-pointer"
          >
            <Download className="h-5 w-5" />
            <span>Download {app?.name || "App"}{app?.size && app.size !== "0 MB" ? ` (${app.size})` : ""}</span>
          </RippleButton>
          <p className="mt-2 text-center text-xs text-[#777777]">Only install APK files from sources you trust. Review app permissions before installation.</p>
        </div>

        <div className="relative pt-1">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search other games like ${app?.name}...`}
              className="h-11 rounded-full border-[#E5E7EB] bg-white pl-10 pr-10 text-base shadow-[0_4px_14px_rgba(0,0,0,0.03)] focus-visible:ring-[#FFC107]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#F1F1F1] text-[#777777] hover:bg-[#E5E7EB]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </form>

          {searchQuery.trim() && (
            <div className="absolute left-0 right-0 top-full mt-2 z-50 max-h-60 overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white shadow-xl p-2 space-y-1">
              {(() => {
                const q = searchQuery.toLowerCase();
                const sourceList = allStoreApps.length > 0 ? allStoreApps : (parsedCache?.apps || similarApps);
                const matched = sourceList.filter(a => a.name.toLowerCase().includes(q)).slice(0, 6);
                if (matched.length === 0) {
                  return <div className="p-3 text-center text-xs text-[#777777]">No games found</div>;
                }
                return matched.map(item => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSearchQuery("");
                      navigate(`/${item.slug || item.id}`, { state: { app: item } });
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#FFF8E1] cursor-pointer transition-colors"
                  >
                    <AppIcon src={resolveUrl(item.icon_url)} alt={item.name} className="h-10 w-10 rounded-xl object-cover shadow-sm" />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-xs font-bold text-[#111111] truncate">{item.name}</p>
                      <p className="text-[10px] text-[#777777]">{item.version ? `Version ${item.version}` : "App details"}</p>
                    </div>
                  </div>
                ));
              })()}
            </div>
          )}
        </div>

        {similarApps.length > 0 && (
          <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF8E1] text-[#FFC107]">
                <Sparkles className="h-4 w-4 fill-[#FFC107]" />
              </span>
              <div>
                <h2 className="font-display text-sm font-bold text-[#111111]">People Also Like (More Games)</h2>
                <p className="text-[10px] text-[#888888]">Other available app listings</p>
              </div>
            </div>
            <div className="space-y-3 pt-1">
              {similarApps.map((simApp, idx) => (
                <AppCard key={simApp.id} app={simApp} index={idx} onDownload={handleDownload} />
              ))}
            </div>
          </div>
        )}

        <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-5 shadow-sm space-y-3">
          <h2 className="font-display text-base font-bold text-[#111111] flex items-center gap-2">
            <Zap className="h-5 w-5 text-[#FFC107] fill-[#FFC107]" /> About {app?.name}
          </h2>
          <p className="text-sm leading-relaxed text-[#555555]">{app?.description || `Detailed information for ${app?.name} has not been added yet. Please check back after the listing is reviewed and updated.`}</p>
          {Array.isArray(app?.features) && app.features.length > 0 ? <ul className="list-disc pl-5 space-y-1 text-sm text-[#555555]">{app.features.map((feature, index) => <li key={index}>{feature}</li>)}</ul> : null}
          {app?.whats_new ? <div><h3 className="font-semibold text-sm text-[#222]">What's new</h3><p className="text-sm text-[#555555]">{app.whats_new}</p></div> : null}
          {app?.requirements ? <div><h3 className="font-semibold text-sm text-[#222]">Requirements</h3><p className="text-sm text-[#555555]">{app.requirements}</p></div> : null}
          {app?.developer ? <p className="text-xs text-[#777777]">Developer: {app.developer}</p> : null}
        </div>

        {/* HOW TO INSTALL SECTION PLACED AT THE BOTTOM */}
        <HowToInstallSection />

        {Array.isArray(app?.faq_items) && app.faq_items.length > 0 ? <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5"><h2 className="font-display text-base font-bold text-[#111111]">Frequently asked questions about {app.name}</h2><div className="mt-3 space-y-3">{app.faq_items.filter(item => item.question && item.answer).map((item, index) => <details key={index} className="border-b border-[#E5E7EB] pb-3"><summary className="cursor-pointer text-sm font-semibold text-[#222]">{item.question}</summary><p className="mt-2 text-sm leading-relaxed text-[#555]">{item.answer}</p></details>)}</div></section> : null}
      </main>

      <SiteFooter />
    </div>
  );
}
