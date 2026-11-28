import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Search, Download, Sparkles, TrendingUp, ShieldCheck, ArrowDownWideNarrow, X, Flame, Trophy, Gift, Star, BadgeCheck, Crown, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import api, { API, resolveUrl } from "@/lib/api";
import SEOHead from "@/components/SEOHead";
import { useSettings, sectionEnabled } from "@/context/SettingsContext";
import AppCard from "@/components/AppCard";
import AppIcon from "@/components/AppIcon";
import RippleButton from "@/components/RippleButton";
import FaqSection from "@/components/FaqSection";
import LegalSection from "@/components/LegalSection";
import LegalDialog from "@/components/LegalDialog";
import SiteFooter from "@/components/SiteFooter";
import ReviewsSection from "@/components/ReviewsSection";
import OptimizedImage from "@/components/OptimizedImage";
import HowToInstallSection from "@/components/HowToInstallSection";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

function normalize(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "");
}

const SORTS = [
  { value: "downloads", label: "Most Downloaded" },
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest" },
];

export default function Store() {
  const { settings } = useSettings();
  const navigate = useNavigate();
  
  const cachedData = typeof window !== "undefined" ? localStorage.getItem("yono_apps_perm_cache") : null;
  const parsedCache = useMemo(() => {
    try {
      return cachedData ? JSON.parse(cachedData) : null;
    } catch (e) {
      return null;
    }
  }, [cachedData]);

  const [data, setData] = useState(() => parsedCache);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("downloads");
  const [legalId, setLegalId] = useState(null);

  const fetchApps = async () => {
    try {
      const res = await api.get("/apps?limit=100");
      if (res.data) {
        setData(res.data);
        localStorage.setItem("yono_apps_perm_cache", JSON.stringify(res.data));
      }
    } catch (e) {
      // Silent fail
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  const handleDownload = (app) => {
    if (app.apk_url && app.apk_url.startsWith("http")) {
      window.open(app.apk_url, "_blank"); 
      api.get(`/apps/${app.id}/download`).catch(() => {});
    } else {
      window.open(`${API}/apps/${app.id}/download`, "_blank");
    }
  };

  const allAppsList = useMemo(() => {
    const rawList = data?.apps || parsedCache?.apps || data?.featured || parsedCache?.featured || [];
    return rawList.filter(app => !app.hidden && !app.noindex);
  }, [data, parsedCache]);

  const aggregateStats = useMemo(() => {
    const rated = allAppsList.filter(app => Number.isFinite(Number(app.rating)) && Number(app.rating) > 0);
    return {
      downloads: allAppsList.reduce((sum, app) => sum + (Number(app.downloads) || 0), 0),
      verified: allAppsList.filter(app => app.verified === true).length,
      rating: rated.length ? (rated.reduce((sum, app) => sum + Number(app.rating), 0) / rated.length).toFixed(1) : null
    };
  }, [allAppsList]);

  const topApps = useMemo(() => {
    const list = [...allAppsList];
    if (list.length === 0) return [];

    // Boss Rummy, Money Rummy aur Gold Rummy ko top par set kiya gaya hai
    const bossRummy = list.find(a => normalize(a.name).includes("bossrummy")) || list[0];
    const moneyRummy = list.find(a => normalize(a.name).includes("moneyrummy")) || list[1] || list[0];
    const goldRummy = list.find(a => normalize(a.name).includes("goldrummy")) || list[2] || list[0];

    const remaining = list.filter(a => a.id !== bossRummy?.id && a.id !== moneyRummy?.id && a.id !== goldRummy?.id);

    return [bossRummy, moneyRummy, goldRummy, ...remaining].map(app => ({
      ...app,
      version: "v2026 Latest",
      size: app.size || "45 MB"
    }));
  }, [allAppsList]);

  const filteredApps = useMemo(() => {
    let list = [...allAppsList];
    if (category !== "All") {
      list = list.filter(a => normalize(a.category) === normalize(category));
    }
    if (search.trim()) {
      const q = normalize(search);
      list = list.filter(a => normalize(a.name).includes(q) || normalize(a.description).includes(q) || normalize(a.category).includes(q));
    }
    
    list.sort((a, b) => {
      if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
      if (sort === "newest") return new Date(b.created_at || 0) - new Date(b.created_at || 0);
      return (b.downloads || 0) - (a.downloads || 0);
    });
    return list;
  }, [allAppsList, category, search, sort]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111111] pb-16">
      <SEOHead
        title="NewYono.Games | Android Games & APK Directory"
        description="Browse Android games and apps on NewYono.Games. Compare available versions, app details and device requirements, and read installation guidance."
        canonical="https://newyono.games/"
        structuredData={[
          { "@context": "https://schema.org", "@type": "WebSite", name: "NewYono.Games", url: "https://newyono.games/" },
          { "@context": "https://schema.org", "@type": "Organization", name: "NewYono.Games", url: "https://newyono.games/" }
        ]}
      />
      
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-sm flex flex-col">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E5E7EB] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-lg bg-gradient-to-r from-[#FFC107] to-[#FF9800] bg-clip-text text-transparent">NewYono.Games</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#22C55E] bg-[#F0FDF4] px-2 py-1 rounded-full">
              <ShieldCheck className="h-3.5 w-3.5" /> 100% Secure
            </span>
          </div>
        </header>

        <div className="p-4 space-y-4 flex-1">
          {/* STATS BAR */}
          <div className="grid grid-cols-3 gap-2 bg-white border border-[#E5E7EB] rounded-2xl p-3 shadow-sm text-center">
            <div className="flex flex-col items-center">
              <Download className="h-4 w-4 text-[#D97706] mb-0.5" />
              <span className="text-xs font-bold text-[#111111]">{aggregateStats.downloads ? aggregateStats.downloads.toLocaleString() : "—"}</span>
              <span className="text-[10px] text-[#777777]">Listed downloads</span>
            </div>
            <div className="flex flex-col items-center border-x border-[#E5E7EB]">
              <ShieldCheck className="h-4 w-4 text-[#16A34A] mb-0.5" />
              <span className="text-xs font-bold text-[#111111]">{aggregateStats.verified || "—"}</span>
              <span className="text-[10px] text-[#777777]">Verified</span>
            </div>
            <div className="flex flex-col items-center">
              <Star className="h-4 w-4 text-[#FFC107] fill-[#FFC107] mb-0.5" />
              <span className="text-xs font-bold text-[#111111]">{aggregateStats.rating || "—"}</span>
              <span className="text-[10px] text-[#777777]">Rating</span>
            </div>
          </div>

          {/* FEATURED GAMES SLIDER */}
          {topApps.length > 0 && !search && category === "All" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <h3 className="font-display font-bold text-sm text-[#111111] flex items-center gap-1.5">
                  <Crown className="h-4 w-4 text-[#FFC107]" /> Trending Featured Games
                </h3>
                <span className="text-xs text-[#777777]">Swipe to explore ➔</span>
              </div>
              
              <div className="w-full overflow-x-auto pb-3 pt-1" style={{ WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}>
                <div className="flex gap-2.5 px-1 w-max items-center">
                  {topApps.map((app, idx) => {
                    const rankNumber = idx + 1;
                    const isTop1 = rankNumber === 1;
                    return (
                      <div 
                        key={app.id || idx} 
                        onClick={() => {
                          if (window._adCooldown) return;
                          window._adCooldown = true;
                          setTimeout(() => { window._adCooldown = false; }, 2000);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                          navigate(`/${app.slug || `app/${app.id}`}`, { state: { app } });
                        }}
                        className={`relative shrink-0 cursor-pointer rounded-2xl border p-2.5 flex flex-col items-center text-center justify-between transition-all select-none ${
                          isTop1 
                            ? "w-[126px] min-h-[205px] border-2 border-[#FFC107] bg-gradient-to-b from-[#FFFDF5] to-white shadow-[0_4px_16px_rgba(255,193,7,0.2)] z-10" 
                            : "w-[114px] min-h-[190px] border-[#E5E7EB] bg-white shadow-sm opacity-95"
                        }`}
                      >
                        <div 
                          className="absolute -left-1 -top-1.5 flex items-center gap-0.5 px-1.5 py-0.2 rounded-full text-[9px] font-black text-white shadow-sm border border-white pointer-events-none"
                          style={{
                            background: rankNumber === 1 
                              ? "linear-gradient(135deg, #FFD700 0%, #FF8C00 100%)" 
                              : rankNumber <= 3 
                              ? "linear-gradient(135deg, #FF9800 0%, #F57C00 100%)" 
                              : "linear-gradient(135deg, #424242 0%, #212121 100%)"
                          }}
                        >
                          <Crown className="h-2 w-2 text-white fill-white" />
                          <span>#{rankNumber}</span>
                        </div>

                        <div className="flex flex-col items-center w-full mt-1">
                          <div className="relative">
                            <AppIcon
                              src={resolveUrl(app.icon_url)}
                              alt={app.name}
                              className={`${isTop1 ? "h-12 w-12" : "h-10 w-10"} rounded-[12px] ring-1 ring-black/5 object-cover shadow-sm`}
                            />
                            <span className="absolute -right-1 -top-1 rounded-full bg-red-500 px-1 py-0.2 text-[6px] font-extrabold text-white shadow-sm leading-none">
                              HOT
                            </span>
                          </div>

                          <h4 className="mt-1.5 line-clamp-2 leading-tight font-display text-[10px] font-bold text-[#111111] w-full h-7 flex items-center justify-center">
                            {app.name}
                          </h4>

                          <div className="mt-1 space-y-0.5 w-full">
                            <div className="flex items-center justify-center gap-0.5 text-[9px] font-semibold text-[#555555]">
                              <Star className="h-2.5 w-2.5 fill-[#FFC107] text-[#FFC107]" />
                              <span>{app.rating?.toFixed(1) || "4.8"}</span>
                            </div>
                            {app.signup_bonus ? (
                              <div className="flex items-center justify-center gap-0.5 text-[8.5px] font-extrabold text-[#D97706] truncate">
                                <Gift className="h-2 w-2 shrink-0" /> {app.signup_bonus}
                              </div>
                            ) : (
                              <div className="text-[8.5px] text-transparent">Bonus</div>
                            )}
                            {app.min_withdraw ? (
                              <div className="text-[8.5px] font-bold text-[#16A34A] truncate">
                                Min {app.min_withdraw}
                              </div>
                            ) : (
                              <div className="text-[8.5px] text-transparent">Min W/D</div>
                            )}
                          </div>
                        </div>

                        <RippleButton
                          onClick={(e) => {
                            e.stopPropagation();
                            if (window._adCooldown) return;
                            window._adCooldown = true;
                            setTimeout(() => { window._adCooldown = false; }, 2000);
                            handleDownload(app);
                          }}
                          className={`mt-2 w-full flex items-center justify-center gap-1 rounded-full py-1 text-[9.5px] font-bold shadow-sm ${
                            isTop1 
                              ? "bg-gradient-to-r from-[#FFC107] to-[#FF9800] text-white hover:opacity-95 shadow-sm" 
                              : "bg-[#FFC107] text-[#111111] hover:bg-[#FFB300]"
                          }`}
                        >
                          <Download className="h-2.5 w-2.5" /> Get
                        </RippleButton>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TELEGRAM JOIN BANNER */}
          <div 
            onClick={() => window.open("https://t.me/yonoagencynetworkofficial", "_blank")}
            className="cursor-pointer bg-gradient-to-r from-[#E0F2FE50] to-[#E0F2FE] border border-[#BAE6FD] rounded-2xl p-3 flex items-center justify-between shadow-sm hover:shadow transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-[#0284C7] flex items-center justify-center text-white shadow-sm shrink-0">
                <Send className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs text-[#0369A1]">Join our Telegram</h4>
                <p className="text-[10px] text-[#0284C7]">Get instant updates & new APK releases</p>
              </div>
            </div>
            <span className="bg-[#0284C7] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
              Join
            </span>
          </div>

          <div className="rounded-2xl border border-sky-100 bg-sky-50 px-4 py-3 text-xs leading-relaxed text-sky-900">
            Check each app's version, developer information and device requirements before installing. App availability and features may change.
          </div>

          {/* SEARCH BAR */}
          <div className="relative pt-1">
            <Search className="absolute left-3.5 top-4 h-4 w-4 text-[#999999]" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 100+ games..."
              className="pl-10 rounded-2xl bg-[#F8F9FA] border-[#E5E7EB] text-sm py-2.5"
            />
          </div>

          {/* ALL GAMES LIST */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-[#111111]">All Games</h3>
              <span className="text-xs text-[#777777]">{filteredApps.length} games</span>
            </div>
            <div className="space-y-3">
              {filteredApps.map((app, idx) => (
                <AppCard key={app.id || idx} app={app} index={idx} onDownload={handleDownload} />
              ))}
            </div>
          </div>
        </div>

        <section className="bg-white border-t border-[#E5E7EB] px-4 py-6 space-y-4 text-xs text-[#555555] leading-relaxed">
          <div>
            <h2 className="font-display font-bold text-base text-[#111111]">Explore Android games and apps</h2>
            <p className="mt-2">NewYono.Games is an app directory that helps visitors browse available Android game and app listings. Open an individual listing to review its description, available version, file size, developer details, supported Android version and any installation notes supplied for that app.</p>
          </div>
          <div>
            <h3 className="font-display font-bold text-sm text-[#111111]">Before installing an APK</h3>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li>Check the app name, developer and version against the developer's official information.</li>
              <li>Review the requested permissions and keep Google Play Protect enabled.</li>
              <li>Only install files from sources you trust and avoid modified or unofficial packages.</li>
              <li>Availability, eligibility and local rules can vary. Real-money gaming can involve financial loss; check the law in your location and do not play if you are under 18.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-display font-bold text-sm text-[#111111]">App information and updates</h3>
            <p className="mt-2">Listing details are provided for general information and should be checked with the relevant app developer before use. If you find incorrect information or a broken link, contact the site team through the contact details in the footer.</p>
          </div>
          <HowToInstallSection />
        </section>

        {/* SITE FOOTER */}
        <SiteFooter onOpenLegal={(id) => setLegalId(id)} />
      </div>

      <LegalDialog legalId={legalId} onClose={() => setLegalId(null)} />
    </div>
  );
}
