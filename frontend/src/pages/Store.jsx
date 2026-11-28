import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import api, { API } from "@/lib/api";
import SEOHead from "@/components/SEOHead";
import AppCard from "@/components/AppCard";
import LegalDialog from "@/components/LegalDialog";
import SiteFooter from "@/components/SiteFooter";
import HowToInstallSection from "@/components/HowToInstallSection";
import { Input } from "@/components/ui/input";

function normalize(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "");
}

export default function Store() {
  
  const cachedData = typeof window !== "undefined" ? localStorage.getItem("yono_apps_perm_cache") : null;
  const parsedCache = useMemo(() => {
    try {
      return cachedData ? JSON.parse(cachedData) : null;
    } catch (e) {
      return null;
    }
  }, [cachedData]);

  const [data, setData] = useState(() => parsedCache);
  const [search, setSearch] = useState(() => new URLSearchParams(window.location.search).get("search") || "");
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
    const source = data || parsedCache || {};
    const combined = [...(source.featured || []), ...(source.apps || []), ...(source.trending || [])];
    const seen = new Set();
    return combined.filter(app => {
      if (!app || app.hidden || app.noindex) return false;
      const key = String(app.id || app.slug || app.name || "");
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [data, parsedCache]);

  const directorySchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Android games and apps on NewYono.Games",
    itemListElement: allAppsList.slice(0, 100).map((app, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: app.name,
      url: `https://newyono.games/${app.slug || app.id}`
    }))
  };

  const filteredApps = useMemo(() => {
    if (!search.trim()) return allAppsList;
    const query = normalize(search);
    return allAppsList.filter(app =>
      normalize(app.name).includes(query) ||
      normalize(app.description).includes(query) ||
      normalize(app.category).includes(query)
    );
  }, [allAppsList, search]);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <SEOHead
        title="NewYono.Games | Android Games & APK Directory"
        description="Browse Android games and apps on NewYono.Games. Explore individual listings, review available app details and device requirements, and find installation guidance."
        canonical="https://newyono.games/"
        structuredData={[
          { "@context": "https://schema.org", "@type": "WebSite", name: "NewYono.Games", url: "https://newyono.games/" },
          { "@context": "https://schema.org", "@type": "Organization", name: "NewYono.Games", url: "https://newyono.games/" },
          directorySchema
        ]}
      />
      
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col bg-white">
        <header className="border-b border-gray-200 bg-white px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-lg text-gray-900">NewYono.Games</span>
          </div>
          <span className="text-xs text-gray-500">Android app directory</span>
        </header>

        <div className="flex-1 space-y-6 px-4 py-6">
          <div className="rounded-2xl border border-sky-100 bg-sky-50 px-4 py-3 text-xs leading-relaxed text-sky-900">
            Check each app's version, developer information and device requirements before installing. App availability and features may change.
          </div>

          {/* SEARCH BAR */}
          <div className="relative">
            <Search className="absolute left-3.5 top-4 h-4 w-4 text-[#999999]" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search games and apps..."
              className="h-12 rounded-lg border-gray-300 bg-white pl-10 text-sm"
            />
          </div>

          {/* ALL GAMES LIST */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-lg font-bold text-gray-900">Android Games & Apps</h1>
              <span className="text-xs text-gray-500">{filteredApps.length} apps</span>
            </div>
            {filteredApps.length ? <div className="space-y-3">{filteredApps.map(app => <AppCard key={app.id} app={app} onDownload={handleDownload} />)}</div> : <p className="rounded-lg border border-gray-200 px-4 py-8 text-center text-sm text-gray-500">No matching apps found. Try another search.</p>}
          </div>
        </div>

        <section className="border-t border-gray-200 bg-white px-4 py-6 space-y-4 text-sm text-gray-600 leading-relaxed">
          <div>
            <h2 className="font-display font-semibold text-base text-gray-900">Explore Android games and apps</h2>
            <p className="mt-2">NewYono.Games is an app directory that helps visitors browse available Android game and app listings. Open an individual listing to review its description, available version, file size, developer details, supported Android version and any installation notes supplied for that app.</p>
          </div>
          <div>
            <h3 className="font-display font-semibold text-sm text-gray-900">Before installing an APK</h3>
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
