import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SiteFooter from "@/components/SiteFooter";

export default function AboutPage() {
  const navigate = useNavigate();
  const description = "Learn what NewYono.Games provides, how app listings are presented, and what to check before installing an Android app.";
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111111]">
      <SEOHead
        title="About NewYono.Games | Android App Directory"
        description={description}
        canonical="https://newyono.games/about"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About NewYono.Games",
          description,
          url: "https://newyono.games/about",
          mainEntity: { "@type": "Organization", name: "NewYono.Games", url: "https://newyono.games/" }
        }}
      />
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col bg-white shadow-sm">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur">
          <button onClick={() => navigate(-1)} aria-label="Go back" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <h1 className="font-display text-base font-bold">About NewYono.Games</h1>
        </header>

        <main className="flex-1 space-y-7 px-5 py-7 text-sm leading-7 text-gray-700">
          <section>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">About this website</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight text-gray-950">A directory for discovering Android apps</h2>
            <p className="mt-3">NewYono.Games helps visitors browse Android game and app listings in one place. Each listing can provide information such as the app description, developer, version, file size, device requirements, features and installation notes when those details are available.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-950">How app listings work</h2>
            <p className="mt-2">Open a listing to review the information published for that app. Availability, supported devices, features, promotions and download destinations may change. Check important details with the app developer or its official source before installing or creating an account.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-950">APK installation and device safety</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>Download apps only from sources you trust.</li>
              <li>Check the developer name, app version and requested permissions.</li>
              <li>Keep Android and Google Play Protect up to date.</li>
              <li>Avoid modified APKs and files that request permissions unrelated to their purpose.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-950">Responsible gaming and local rules</h2>
            <p className="mt-2">Some listed apps may include games involving entry fees, deposits or prizes. These activities can involve financial loss and are subject to local laws and age restrictions. You must be at least 18 to access age-restricted services. Check the rules that apply where you live, set strict limits and never treat gaming as a source of income.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-950">Corrections and contact</h2>
            <p className="mt-2">If a listing contains incorrect information, an outdated version or a broken download link, please contact the site team using the contact information provided in the website footer. Include the app name and page address so the issue can be identified.</p>
          </section>

          <p className="border-t border-gray-200 pt-5 text-xs text-gray-500">NewYono.Games is an informational app directory. Listing an app does not mean that the website develops, owns or operates that app.</p>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
