import { useNavigate } from "react-router-dom";
import { Star, BadgeCheck, Download, Gift } from "lucide-react";
import AppIcon from "@/components/AppIcon";
import RippleButton from "@/components/RippleButton";
import { resolveUrl } from "@/lib/api";
import { getBadge } from "@/lib/badge";

export default function AppCard({ app, onDownload }) {
  const navigate = useNavigate();
  const badge = getBadge(app);

  const openDetails = () => {
    navigate(`/${app.slug || `app/${app.id}`}`, { state: { app } });
  };

  return (
    <article className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3">
      <button type="button" onClick={openDetails} className="flex min-w-0 flex-1 items-center gap-3 text-left">
        <span className="relative shrink-0">
          <AppIcon
            src={resolveUrl(app.icon_url)}
            alt={app.name}
            width={56}
            height={56}
            loading="lazy"
            className="h-14 w-14 rounded-lg object-cover"
          />
          {badge ? <span className="absolute -right-1 -top-1 rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-semibold text-amber-900">{badge.label}</span> : null}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block whitespace-normal break-words text-sm font-semibold leading-snug text-gray-900">{app.name}</span>
          <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-500">
            {app.size && app.size !== "0 MB" ? <span>{app.size}</span> : null}
            {app.verified === true ? <span className="inline-flex items-center gap-1 text-green-700"><BadgeCheck className="h-3.5 w-3.5" /> Verified</span> : null}
            {Number(app.rating) > 0 ? <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 fill-amber-400 text-amber-400" />{Number(app.rating).toFixed(1)}</span> : null}
          </span>
          {app.signup_bonus || app.min_withdraw ? (
            <span className="mt-1 block truncate text-xs text-gray-600">
              {[app.signup_bonus ? `Bonus ${app.signup_bonus}` : null, app.min_withdraw ? `Min. withdrawal ${app.min_withdraw}` : null].filter(Boolean).join(" · ")}
            </span>
          ) : null}
        </span>
      </button>
      <RippleButton
        onClick={(event) => {
          event.stopPropagation();
          onDownload?.(app);
        }}
        data-testid={`download-btn-${app.id}`}
        className="flex shrink-0 items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-50"
      >
        <Download className="h-3.5 w-3.5" />
        <span>Download</span>
      </RippleButton>
    </article>
  );
}
