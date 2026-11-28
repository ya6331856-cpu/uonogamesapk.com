import { useNavigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Star, BadgeCheck, Download, Gift } from "lucide-react";
import AppIcon from "@/components/AppIcon";
import RippleButton from "@/components/RippleButton";
import { resolveUrl } from "@/lib/api";
import { getBadge } from "@/lib/badge";

export const AppCard = ({ app, index = 0, onDownload }) => {
  const navigate = useNavigate();
  const badge = getBadge(app);
  
  const handleClick = () => {
    navigate(`/${app.slug || `app/${app.id}`}`, { state: { app } });
  };

  const handleDownloadClick = (e) => {
    e.stopPropagation(); 
        if (onDownload) {
      onDownload(app); 
    }
  };

  return (
    <div
      onClick={handleClick}
      role="link"
      tabIndex={0}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") handleClick(); }}
      data-testid={`app-card-${app.id}`}
      className="relative flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-white p-3"
    >
      {/* BALANCED APP ICON (h-16 w-16) */}
      <div className="relative shrink-0 pt-0.5">
        <AppIcon
          src={resolveUrl(app.icon_url)}
          alt={app.name}
          width={64}
          height={64}
          loading="lazy"
          className="h-14 w-14 rounded-lg object-cover"
        />
        {badge && (
          <span
            data-testid={`app-badge-${app.id}`}
            className="absolute -right-1 -top-1 rounded-full px-1.5 py-0.5 text-[8px] font-extrabold leading-none shadow-sm"
            style={{ color: badge.color, backgroundColor: badge.bg }}
          >
            {badge.label}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1.5">
          <h3
            className="line-clamp-1 font-display text-sm font-bold leading-tight text-[#111111]"
            data-testid={`app-name-${app.id}`}
          >
            {app.name}
          </h3>
          <div className="flex shrink-0 items-center gap-0.5 text-gray-600">
            <Star className="h-3 w-3 fill-[#FFC107] text-[#FFC107]" />
            {Number.isFinite(Number(app.rating)) && Number(app.rating) > 0 ? <span className="text-xs font-semibold text-[#111111]">{Number(app.rating).toFixed(1)}</span> : <span className="text-xs text-[#777777]">Not rated</span>}
          </div>
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-[#777777]">
          {app.size && app.size !== "0 MB" ? <span>{app.size}</span> : null}
          {app.verified && (
            <span className="inline-flex items-center gap-0.5 text-[#22C55E]">
              <BadgeCheck className="h-3.5 w-3.5" />
              <span className="font-medium">Verified</span>
            </span>
          )}
        </div>

        {(app.signup_bonus || app.min_withdraw) && (
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5" data-testid={`app-rewards-${app.id}`}>
            {app.signup_bonus && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FFC107] to-[#FF9800] px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                <Gift className="h-3 w-3" /> Bonus {app.signup_bonus}
              </span>
            )}
            {app.min_withdraw && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDF4] px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
                Min W/D {app.min_withdraw}
              </span>
            )}
          </div>
        )}
      </div>

      <RippleButton
        onClick={handleDownloadClick}
        data-testid={`download-btn-${app.id}`}
        className={`flex shrink-0 items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
          isDownloaded
            ? "bg-[#22C55E] text-white shadow-[0_4px_14px_rgba(34,197,94,0.35)] hover:bg-[#16A34A]"
            : "bg-[#FFC107] text-[#111111] shadow-[0_4px_14px_rgba(255,193,7,0.35)] hover:bg-[#FFB300]"
        }`}
      >
        <Download className="h-3.5 w-3.5" />
        <span className="hidden xs:inline">Download</span>
        <span className="xs:hidden">Get</span>
      </RippleButton>
    </div>
  );
};

export default AppCard;
